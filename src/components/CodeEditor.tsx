import './monacoSetup'
import Editor from '@monaco-editor/react'

interface Props {
  value: string
  onChange: (value: string) => void
}

export default function CodeEditor({ value, onChange }: Props) {
  return (
    <div className="editor">
      <Editor
        height="100%"
        language="cpp"
        theme="vs-dark"
        value={value}
        onChange={(v) => onChange(v ?? '')}
        loading={<div className="editor-loading">에디터 불러오는 중...</div>}
        options={{
          fontSize: 15,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          tabSize: 4,
          automaticLayout: true,
          padding: { top: 12 },
        }}
      />
    </div>
  )
}
