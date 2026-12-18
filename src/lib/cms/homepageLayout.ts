import type { CmsBlock, CmsBlockType } from './types'

/** Homepage sections that should appear once. Later copies are treated as accidental repeats. */
const SINGLETON_HOME_BLOCKS = new Set<CmsBlockType>([
  'hero',
  'bookAnimation',
  'cities',
  'litFestsA',
  'litFestsB',
  'cityEvents',
  'authorHero',
  'mosaic',
  'wall',
  'testimonials',
  'promise',
  'faq',
  'manifesto',
  'movement',
  'truth',
  'conversation',
  'sparks',
  'experience',
  'wallIframe',
])

function preferredSingleton(blocks: CmsBlock[]): CmsBlock {
  for (let i = blocks.length - 1; i >= 0; i -= 1) {
    if (blocks[i].enabled !== false) return blocks[i]
  }
  return blocks[blocks.length - 1]
}

/**
 * Keep the first position of each homepage section, but use the latest copy's
 * content so a newer duplicate is not discarded.
 */
export function dedupeHomepageLayout(layout: CmsBlock[]): CmsBlock[] {
  const groups = new Map<CmsBlockType, CmsBlock[]>()
  for (const block of layout) {
    if (!SINGLETON_HOME_BLOCKS.has(block.blockType)) continue
    const list = groups.get(block.blockType) ?? []
    list.push(block)
    groups.set(block.blockType, list)
  }

  const seen = new Set<CmsBlockType>()
  const next: CmsBlock[] = []
  for (const block of layout) {
    if (!SINGLETON_HOME_BLOCKS.has(block.blockType)) {
      next.push(block)
      continue
    }
    if (seen.has(block.blockType)) continue
    seen.add(block.blockType)
    next.push(preferredSingleton(groups.get(block.blockType) ?? [block]))
  }
  return next
}
