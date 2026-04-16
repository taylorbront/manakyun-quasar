/* eslint-disable @typescript-eslint/no-explicit-any */
import { ROUTES } from '@/router/routes'
import { JPTokenStreamData, FuriganaType } from '@/types'
const Kuroshiro = require('kuroshiro/dist/kuroshiro')
const KuromojiAnalyzer = require('../../../nlp_utils/browser/kuroshiro-analyzer-kuromoji')
const Kuromoji = require('../../../nlp_utils/browser/kuromoji')

export class ParsingService {
  // dont use these vars directly
  private _furiganafyer: any = null
  private _lemmatizer: any = null

  // TODO need to check memory cost of furiganafyer and lemmatizer

  public initFuriganafyer (): Promise<any> {
    return new Promise((resolve, reject) => {
      if (this._furiganafyer) {
        resolve(this._furiganafyer)
      } else {
        const kuroshiro = new Kuroshiro()
        const kuromojiMorpher = new KuromojiAnalyzer({ dictPath: ROUTES.PUB_KUROMOJI_DATA })
        kuroshiro.init(kuromojiMorpher).then(() => {
          console.log('kuroshiro inited!')
          this._furiganafyer = kuroshiro
          resolve(this._furiganafyer)
        }).catch((err: unknown) => {
          console.error(err)
          reject(err)
        })
      }
    })
  }

  public initLemmatizer (): Promise<any> {
    return new Promise((resolve, reject) => {
      if (this._lemmatizer) {
        resolve(this._lemmatizer)
      } else {
        Kuromoji.builder({ dicPath: ROUTES.PUB_KUROMOJI_DATA }).build((err: any, tokenizer: any) => {
          if (err) {
            console.error(err)
            reject(err)
          } else {
            this._lemmatizer = tokenizer
            resolve(this._lemmatizer)
          }
        })
      }
    })
  }

  public furiganafy (rawJpText: string, furiganaType: FuriganaType = 'hiragana'): Promise<JPTokenStreamData> {
    if (rawJpText.length === 0) return Promise.resolve({ tokens: [], rubyResult: '', category: 'unknown' })
    return new Promise<JPTokenStreamData>((resolve, reject) => {
      this.initFuriganafyer().then((furiganafyer: any) => {
        furiganafyer.convert(rawJpText, { to: furiganaType, mode: 'furigana' }).then((rubyResult: any) => {
          const tokStream: JPTokenStreamData = { tokens: [], rubyResult, category: 'kana' }
          if (rubyResult.indexOf('<ruby>') < 0) {
            tokStream.kanaResult = rubyResult
            return resolve(tokStream)
          }
          const splitResults = rubyResult.split(/<ruby>(.*?)<\/ruby>/ui)
          let rtmatches = null
          let kanaResult = ''
          splitResults.forEach((rubyToken: string) => {
            if (rubyToken.length === 0) return
            rtmatches = null
            rtmatches = rubyToken.match(/(.*?)<rp>\(<\/rp><rt>(.*?)<\/rt>/ui)
            if (rtmatches) {
              kanaResult = kanaResult.concat(rtmatches[2])
              tokStream.tokens.push({ base: rtmatches[1], furigana: rtmatches[2] })
            } else {
              tokStream.category = 'mixed'
              tokStream.tokens.push({ base: rubyToken })
            }
          })
          if (tokStream.category === 'kana') {
            tokStream.kanaResult = kanaResult
          }
          resolve(tokStream)
        }).catch((err: any) => {
          console.error('furiganafy error')
          console.error(err)
          reject(err)
        })
      })
    })
  }

  public lemmatize (tokenString: string) {
    this.initLemmatizer().then((lemmatizer: any) => {
      const tokens = lemmatizer.tokenize(tokenString)
      console.log(tokens)
    }).catch((err: any) => {
      console.error('lemmatize error')
      console.log(err)
    })
  }
}
