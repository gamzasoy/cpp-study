/**
 * Monaco 에디터를 CDN 대신 앱에 직접 번들한다.
 * (학교·회사 네트워크에서 CDN이 막혀도 에디터가 동작하도록)
 * C++ 문법 강조만 등록해서 번들 크기를 줄인다.
 */
import { loader } from '@monaco-editor/react'
import * as monaco from 'monaco-editor/editor/editor.api'
import 'monaco-editor/languages/definitions/cpp/register'
import EditorWorker from 'monaco-editor/editor/editor.worker?worker'

self.MonacoEnvironment = {
  getWorker: () => new EditorWorker(),
}

loader.config({ monaco })
