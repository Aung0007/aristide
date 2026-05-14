import source from '../data/home-d-webp.json'

const mediaAssets = import.meta.glob('../assets/media/**/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const externalArrow = '\u2197'

const decodeText = (value = '') =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const stripTags = (value = '') => decodeText(value.replace(/<[^>]*>/g, ' '))

const getMatch = (value, pattern) => value.match(pattern)?.[1] ?? ''

const getAttr = (value, attr) =>
  value.match(new RegExp(`${attr}="([^"]*)"`, 'i'))?.[1] ?? ''

const getTitleLines = (slideHtml) => {
  const starts = [...slideHtml.matchAll(/<div class="t[^"]*">/g)].map((match) => match.index)

  return starts.map((start, index) => {
    const nextTitle = starts[index + 1]
    const infoStart = slideHtml.indexOf('<div class="i-l">', start)
    const end = nextTitle ?? (infoStart > -1 ? infoStart : slideHtml.length)
    const block = slideHtml.slice(start, end)
    const letters = [...block.matchAll(/<div\s+style="[^"]*">([\s\S]*?)<\/div>/g)]

    return letters.map((letter) => stripTags(letter[1])).join('')
  })
}

const getInfoRows = (slideHtml) => {
  const infoBlock = getMatch(slideHtml, /<div class="i-l">([\s\S]*?)<\/div><div class="i-r">/)
  const rows = [...infoBlock.matchAll(/<div><div[^>]*>(.*?)<\/div><div[^>]*>(.*?)<\/div><div[^>]*>(.*?)<\/div><\/div>/g)]

  return rows.map((row) => ({
    marker: stripTags(row[1]),
    label: stripTags(row[2]),
    value: stripTags(row[3]),
  }))
}

const getDescription = (slideHtml) => {
  const descriptionBlock = getMatch(slideHtml, /<div class="i-r">([\s\S]*?)<\/div><a class="e/)
  const lines = [...descriptionBlock.matchAll(/<div[^>]*>(.*?)<\/div>/g)]

  return lines
    .map((line) => stripTags(line[1]))
    .filter(Boolean)
}

const getProjectHtml = () => {
  const listHtml = getMatch(source.app, /<ul id="li">([\s\S]*?)<\/ul><a id="p"/)
  return [...listHtml.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((match) => match[1])
}

const projectHtml = getProjectHtml()

export const rawHomeData = source
export const rawAppHtml = source.app
export const rawCache = source.cache

export const routeMap = source.routes

export const projects = source.data.work.map((project, index) => {
  const html = projectHtml[index] ?? ''
  const title = source.cache[project.url]?.title?.replace(/^Aristide Benoist\s+.\s+/, '') ?? ''

  return {
    id: project.url.slice(1),
    index,
    number: String(index + 1).padStart(2, '0'),
    total: String(source.data.workL).padStart(2, '0'),
    title,
    titleLines: getTitleLines(html),
    metadata: getInfoRows(html),
    description: getDescription(html),
    url: project.url,
    folder: project.folder,
    visit: project.visit || null,
    media: project.media,
    mediaLength: project.mediaL,
    multiply: project.multiply,
    inOverLight: project.inOverLight,
    infoOpacity: project.info?.opacity ?? 1,
    colors: {
      background: project.color.bg,
      backgroundRgb: project.color.bg.map((channel) => Math.round(channel * 255)),
      text: project.color.txt.rgb,
      textRgb: project.color.txt['255'],
      work: project.color.work,
    },
    titleAnimation: project.title,
  }
})

export const workLength = source.data.workL

export const routes = Object.entries(routeMap).map(([path, page]) => ({
  path,
  page,
  title: source.cache[path]?.title ?? source.cache['/']?.title,
}))

export const aboutContent = {
  code: ['ESY68', '33098L'],
  description: [
    'ARISTIDE BENOIST IS A DEVELOPER WHO SPECIALIZES IN',
    'MOTION AND INTERACTION. AS AN INDEPENDENT, HE WORKS',
    'WITH COMPANIES, AGENCIES, STARTUPS AND INDIVIDUALS',
    'ALL OVER THE WORLD.',
  ],
  socials: [
    { label: `EMAIL ${externalArrow}`, href: 'mailto:aristide.benoist@gmail.com' },
    { label: `INSTAGRAM ${externalArrow}`, href: 'https://www.instagram.com/aristidebenoist' },
    { label: `TWITTER ${externalArrow}`, href: 'https://twitter.com/AristideBenoist' },
    { label: `BEHANCE ${externalArrow}`, href: 'https://www.behance.net/aristidebenoist' },
    { label: `DRIBBBLE ${externalArrow}`, href: 'https://dribbble.com/aristidebenoist' },
    { label: `LINKEDIN ${externalArrow}`, href: 'https://www.linkedin.com/in/aristide-benoist' },
    { label: `GITHUB ${externalArrow}`, href: 'https://github.com/aristidebenoist' },
  ],
  lists: [
    {
      title: 'CLIENTS',
      items: [
        'A',
        'BEAR GRYLLS',
        'DRIBBBLE',
        'FUSE PROJECT',
        'GOOGLE',
        'HIMS & HERS',
        'INSTAGRAM',
        'JACQUES MARIE MAGE',
        'MGM STUDIOS',
        'NETFLIX',
        'OBAMA FOUNDATION',
        'RAPPI',
        'SUPER FRIENDLY',
        'TWITCH',
        'WATSON DG',
        'Z',
      ],
    },
    {
      title: 'AWWWARDS',
      items: [
        { count: '2', label: 'INDEPENDENT OF THE YEAR' },
        { count: '3', label: 'SITE OF THE MONTH' },
        { count: '30', label: 'SITE OF THE DAY' },
        { count: '27', label: 'DEVELOPER AWARD' },
        { count: '6', label: 'MOBILE OF THE WEEK' },
        { count: '22', label: 'MOBILE EXCELLENCE' },
        '0',
        '1',
        '2',
      ],
    },
    {
      title: 'FWA',
      items: [
        { count: '1', label: 'FWA OF THE MONTH' },
        { count: '2', label: 'FWAWWWARD' },
        { count: '22', label: 'FWA OF THE DAY' },
        '0',
        '1',
        '2',
        '3',
      ],
    },
    {
      title: 'BEHANCE',
      items: [
        { count: '1', label: 'GRAPHIC DESIGN' },
        { count: '7', label: 'GALLERY' },
        { count: '11', label: 'INTERACTION' },
        '0',
        '1',
        '2',
        '3',
      ],
    },
  ],
  designCredit: {
    label: `DESIGN BY JW.S (JON WAY STUDIO) ${externalArrow}`,
    href: 'https://www.jonway.studio',
  },
  rights: ['ALL RIGHTS RESERVED', 'ARISTIDE BENOIST 2026\u00ae'],
}

export const getProjectByPath = (path) =>
  projects.find((project) => project.url === path) ?? null

export const getProjectMediaUrl = (project, mediaIndex, type = 'w') => {
  const key = `../assets/media/${project.folder}/${type}/${mediaIndex}.webp`
  return mediaAssets[key] ?? ''
}

export const getProjectHomeMediaUrl = (project) =>
  getProjectMediaUrl(project, 0, 'h') || getProjectMediaUrl(project, project.media[0])

export const getHomePreloadUrls = () =>
  projects
    .map((project) => getProjectHomeMediaUrl(project))
    .filter(Boolean)

export const getProjectMedia = (project, type = 'w') =>
  project.media.map((mediaIndex) => ({
    index: mediaIndex,
    type,
    src: getProjectMediaUrl(project, mediaIndex, type),
  }))
