import { describe, expect, it } from 'vitest'
import { GodboltRunner, parseGodboltResponse } from '../engine/runner'

describe('parseGodboltResponse', () => {
  it('실행 성공 응답', () => {
    const r = parseGodboltResponse({
      code: 0,
      didExecute: true,
      stdout: [{ text: '1' }, { text: '2' }],
      stderr: [],
      buildResult: { code: 0, stdout: [], stderr: [] },
    })
    expect(r).toEqual({ compiled: true, compileOutput: '', stdout: '1\n2', stderr: '', exitCode: 0, timedOut: false })
  })

  it('컴파일 실패 응답 (ANSI 색상 제거)', () => {
    const r = parseGodboltResponse({
      code: -1,
      didExecute: false,
      buildResult: { code: 1, stdout: [], stderr: [{ text: "\u001b[01m<source>:3:1: error: expected ';'\u001b[m" }] },
    })
    expect(r.compiled).toBe(false)
    expect(r.compileOutput).toBe("<source>:3:1: error: expected ';'")
    expect(r.exitCode).toBeNull()
  })
})

describe('GodboltRunner', () => {
  it('stdin 과 소스를 담아 POST 한다', async () => {
    let captured: { url: string; body: any } | null = null
    const fakeFetch = (async (url: string, init: RequestInit) => {
      captured = { url, body: JSON.parse(String(init.body)) }
      return new Response(JSON.stringify({ code: 0, didExecute: true, stdout: [{ text: 'hi' }], buildResult: { code: 0 } }))
    }) as unknown as typeof fetch
    const r = await new GodboltRunner('g132', 'https://example.test', fakeFetch).run('src', '3 4')
    expect(r.stdout).toBe('hi')
    expect(captured!.url).toBe('https://example.test/api/compiler/g132/compile')
    expect(captured!.body.source).toBe('src')
    expect(captured!.body.options.executeParameters.stdin).toBe('3 4')
    expect(captured!.body.options.filters.execute).toBe(true)
  })

  it('HTTP 에러는 예외', async () => {
    const fakeFetch = (async () => new Response('x', { status: 429 })) as unknown as typeof fetch
    await expect(new GodboltRunner('g132', 'https://e.test', fakeFetch).run('', '')).rejects.toThrow('429')
  })
})
