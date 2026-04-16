import { Optionable } from '@/types'

const mkFonts: Array<Optionable<string>> = [
  {
    label: 'Roboto',
    value: 'Roboto'
  },
  {
    label: 'Noto Sans Japanese',
    value: 'NotoSansJP-Regular'
  },
  {
    label: 'Noto Serif Japanese',
    value: 'NotoSerifJP-Regular'
  },
  {
    label: 'Zen Kurenaido',
    value: 'ZenKurenaido-Regular'
  }
]
Object.freeze(mkFonts)

export default mkFonts
