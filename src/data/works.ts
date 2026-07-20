export interface Work {
  src: string
  title: string
  series: string
  seriesZh: string
}

const asset = (name: string) => `./assets/${encodeURIComponent(name)}`

const SERIES = {
  jojo: { name: 'JOJO Hyperreal Bionic', zh: 'JOJO 系列仿生作品' },
  y2k: { name: 'Y2K Retro-Mecha Illustration', zh: '日系千禧复古机械插画系列' },
  cinema: { name: 'Cinematic Commercial Photography', zh: '电影感商业摄影作品系列' },
  sorayama: { name: 'Sorayama Chrome Surrealism', zh: '空山基机械赛博超现实系列' },
} as const

function make(seriesKey: keyof typeof SERIES, files: string[]): Work[] {
  const s = SERIES[seriesKey]
  return files.map((f) => ({
    src: asset(f),
    title: f.replace(/\.(png|jpg)$/, ''),
    series: s.name,
    seriesZh: s.zh,
  }))
}

export const WORKS: Work[] = [
  ...make('jojo', [
    'jojo1.png', 'jojo2.jpg', 'jojo3.png', 'jojo4.jpg', 'jojo5.jpg',
    'jojo6.jpg', 'jojo7.png', 'jojo8.png', 'jojo9.jpg',
  ]),
  ...make('y2k', [
    '日系千禧复古机械插画系列1.png',
    '日系千禧复古机械插画系列2.png',
    '日系千禧复古机械插画系列3.png',
  ]),
  ...make('sorayama', [
    '空山基机械赛博超现实系列1.png',
    '空山基机械赛博超现实系列2.png',
    '空山基机械赛博超现实系列3.png',
    '空山基机械赛博超现实系列6.png',
    '空山基机械赛博超现实系列7.png',
    '空山基机械赛博超现实系列8.png',
    '空山基机械赛博超现实系列9.png',
    '空山基机械赛博超现实系列10.png',
  ]),
  ...make('cinema', [
    '电影感商业摄影作品系列1.png',
    '电影感商业摄影作品系列2.png',
    '电影感商业摄影作品系列3.png',
    '电影感商业摄影作品系列4.png',
    '电影感商业摄影作品系列5.png',
    '电影感商业摄影作品系列6.png',
    '电影感商业摄影作品系列7.png',
    '电影感商业摄影作品系列8.png',
    '电影感商业摄影作品系列9.png',
    '电影感商业摄影作品系列10.png',
    '电影感商业摄影作品系列11.png',
  ]),
]
