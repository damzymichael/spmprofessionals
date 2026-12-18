import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

type Node = Record<string, unknown>

const textNode = (text: string): Node => ({
  type: 'text',
  text,
  format: 0,
  style: '',
  mode: 'normal',
  detail: 0,
  version: 1,
})

const block = (type: string, text: string, extra: Node = {}): Node => ({
  type,
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr',
  ...extra,
  children: [textNode(text)],
})

const paragraphs = (text: string): Node[] =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => block('paragraph', p, { textFormat: 0, textStyle: '' }))

const editorState = (children: Node[]): SerializedEditorState =>
  ({
    root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children },
  }) as unknown as SerializedEditorState

/** Converts plain text (paragraphs separated by blank lines) into a Lexical rich-text value. */
export function plainTextToRichText(text: string): SerializedEditorState {
  return editorState(paragraphs(text))
}

/** Children of a section body that may be plain text or already rich text. */
const bodyNodes = (body: unknown): Node[] =>
  typeof body === 'string'
    ? paragraphs(body)
    : (((body as SerializedEditorState | null)?.root?.children ?? []) as unknown as Node[])

/**
 * Builds one rich-text document from the old article shape: an intro paragraph
 * followed by sections (an H2 heading plus body each).
 */
export function articleToRichText(
  intro: string | undefined,
  sections: { heading?: string; body?: unknown }[] = [],
): SerializedEditorState {
  return editorState([
    ...(intro ? paragraphs(intro) : []),
    ...sections.flatMap((s) => [
      ...(s.heading ? [block('heading', s.heading, { tag: 'h2' })] : []),
      ...bodyNodes(s.body),
    ]),
  ])
}
