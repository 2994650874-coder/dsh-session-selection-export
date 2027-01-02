/**
 * Host half: one exact authenticated Fetch route that reads the committed
 * logical log of the calling browser's current session. It never starts an
 * Agent, never writes session data, and never reaches a model.
 */

import { buildTranscript } from './transcript.js'
import { EXPORT_SESSION_ROUTE } from './src/route.js'
import { Readable } from 'node:stream'

/** The authenticated Fetch carrier is required on the Web GUI. */
export const inject = ['connection']

/** Browser-relative route, registered on the shared authenticated API channel. */
export { EXPORT_SESSION_ROUTE }

/**
 * @param ctx - Cordis Host context.
 */
export function apply(ctx) {
  // sessionQuery is optional: the route exists only in profiles that provide
  // the query service. The route owns its lifetime on the injected scope.
  ctx.inject(['sessionQuery'], (scope) => {
    const query = scope.sessionQuery
    scope.effect(() => scope.connection.fetch.register({
      path: EXPORT_SESSION_ROUTE,
      methods: ['GET'],
      requestBody: 'buffered',
      fetch: (request) => readSession(request, query, scope),
    }), 'export-selection: session log read route')
  })
}

async function optionalProjectName(scope, sessionId) {
  try {
    const registry = scope.get?.('projectRegistry')
    const project = await registry?.projectOfSession?.(sessionId)
    return typeof project?.name === 'string' ? project.name.trim() : ''
  } catch {
    // Project metadata is optional even when the registry is reloading.
    return ''
  }
}

async function readSession(request, query, scope) {
  let sessionId
  let attachmentId
  try {
    const params = new URL(request.url).searchParams
    sessionId = params.get('sessionId')
    attachmentId = params.get('attachment')
  } catch {
    return jsonError(400, 'invalid request URL')
  }
  if (!sessionId || sessionId.length > 160 || !/^session-[\w-]+$/.test(sessionId)) return jsonError(400, 'invalid sessionId')
  try {
    request.signal.throwIfAborted()
    const snapshot = await query.readSession(sessionId)
    request.signal.throwIfAborted()
    const transcript = buildTranscript(snapshot.events)
    if (attachmentId) {
      const entry = transcript.turns.flatMap(turn => turn.entries).find(item => item.id === attachmentId && item.attachment)
      if (!entry) return jsonError(404, 'attachment not found in this session')
      const service = scope.get?.('attachments')
      if (!service) return jsonError(503, 'attachment storage unavailable')
      const { type, ref } = entry.attachment
      const mime = type === 'image' && /^image\/(png|jpeg|webp|gif|avif)$/.test(ref.mediaType)
        ? ref.mediaType : 'application/octet-stream'
      const body = type === 'image' ? (await service.readImage(ref, request.signal)).data
        : Readable.toWeb(Readable.from(service.readFileStream(ref, request.signal)))
      return new Response(body, { headers: { 'content-type': mime, 'cache-control': 'no-store',
        'content-disposition': 'attachment', 'x-content-type-options': 'nosniff' } })
    }
    return json({
      session: {
        id: snapshot.session?.id ?? sessionId,
        projectName: await optionalProjectName(scope, sessionId),
        title: transcript.title || snapshot.session?.title || '',
      },
      turns: transcript.turns.map(turn => ({ ...turn, entries: turn.entries.map(({ attachment, ...entry }) => entry) })),
    })
  } catch (error) {
    const code = typeof error?.code === 'string' ? error.code : ''
    if (code === 'SESSION_QUERY_SESSION_NOT_FOUND') return jsonError(404, 'session not found')
    return jsonError(500, 'could not read the session log')
  }
}

function json(value) {
  return new Response(JSON.stringify(value), {
    status: 200,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  })
}

function jsonError(status, message) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  })
}
