import costumeData from '../data/costumes.json'

export const ICON_BASE = `${import.meta.env.BASE_URL}images/Shiny%20Showcase/`

// [field key on shiny record, badge label, icon filename or null if no icon exists]
export const BADGE_FLAGS = [
  ['Egg', 'Egg', 'egg.png'],
  ['Alpha', 'Alpha', null],
  ['Safari', 'Safari', 'safari.png'],
  ['Fossil', 'Fossil', 'fossil.png'],
  ['Swarm', 'Swarm', 'swarm.png'],
  ['Fishing', 'Fishing', 'fishing.png'],
  ['Honey Tree', 'Honey', 'honey.png'],
  ['Event', 'Event', 'event.png'],
  ['Secret Shiny', 'Secret', 'secretshiny.png'],
  ['Killed', 'Killed', 'killed.png'],
  ['Costumed', 'Costumed', 'costumed.png'],
]

export const TROPHIES = [
  { file: 'gold.png', label: 'Champion', className: 'rankGold' },
  { file: 'silver.png', label: '', className: 'rankSilver' },
  { file: 'bronze.png', label: '', className: 'rankBronze' },
]

export const TAG_CLASS_BY_LABEL = {
  Secret: 'tagSecret',
  Alpha: 'tagAlpha',
  Egg: 'tagEgg',
  Safari: 'tagSafari',
  Honey: 'tagHoney',
  Fossil: 'tagFossil',
  Fishing: 'tagFishing',
  Swarm: 'tagSwarm',
  Headbutt: 'tagHeadbutt',
  Event: 'tagEvent',
  Fav: 'tagFav',
  Favourite: 'tagFav',
  Favorite: 'tagFav',
  Legend: 'tagLegend',
  Mystery: 'tagMystery',
  Reaction: 'tagReaction',
  Killed: 'tagKilled',
  Costumed: 'tagCostumed',
}

export function getCostumeSpriteUrl(pokemon) {
  if (!pokemon) return null
  const name = String(pokemon).trim().toLowerCase()
  const entry = costumeData.find((costume) =>
    String(costume.name).trim().toLowerCase() === name
  )
  if (!entry?.files?.front) return null

  const shinyFront = entry.files.front.replace('-n-', '-s-')
  return `${ICON_BASE.replace(/Shiny%20Showcase\/$/, 'Shiny%20Showcase/costumes/')}${shinyFront}-1.webp`
}

export function isTruthyFlag(value) {
  if (value == null) return false
  return ['yes', 'y', 'true', '1'].includes(String(value).trim().toLowerCase())
}

export function getTagClassName(label) {
  return TAG_CLASS_BY_LABEL[label] || 'tagEgg'
}
