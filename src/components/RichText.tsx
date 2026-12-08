import { Fragment, type ReactNode } from 'react'

/** **굵게** 와 `인라인 코드` 를 처리한다 */
function renderInline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 1) {
      return <code key={i}>{part.slice(1, -1)}</code>
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 3) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

/** ``` 로 감싼 부분은 코드 블록, 나머지는 줄 단위 문단으로 렌더링한다 */
export default function RichText({ text }: { text: string }) {
  const segments = text.split('```')
  return (
    <div className="richtext">
      {segments.map((seg, i) =>
        i % 2 === 1 ? (
          <pre key={i} className="codeblock">
            {seg.replace(/^\n/, '').replace(/\n$/, '')}
          </pre>
        ) : (
          seg
            .split('\n')
            .filter((line, j, arr) => line.trim() !== '' || (j > 0 && j < arr.length - 1))
            .map((line, j) =>
              line.trim() === '' ? (
                <div key={`${i}-${j}`} className="spacer" />
              ) : (
                <p key={`${i}-${j}`}>{renderInline(line)}</p>
              ),
            )
        ),
      )}
    </div>
  )
}
