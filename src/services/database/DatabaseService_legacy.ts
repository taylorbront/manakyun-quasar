// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
/* eslint-disable */
import { VocabularyQueryParams, Nullable, AudioData, VocabularyIndexed, PosTagIndexed, VocabularyRequestResult, TagQueryParams, TagRequestResult, LiebiaoIndexed, TagIndexed, LiebiaoRequestData, LiebiaoRequestResult } from '@/types'
import { VocabularyDB } from '@/services/database/VocabularyDB'
// import Dexie from 'dexie'

type TableType = 'vocabulary' | 'liebiao' | 'tag'

console.log('DatabaseService imported!')

export class DatabaseService {
  public vocabDB: Nullable<VocabularyDB> = null

  /*
  constructor () {
    this.vocabDB = new VocabularyDB()
  }
  */

  public initDB () {
    this.vocabDB = new VocabularyDB()
    /*
    import('@/services/database/vocabularyDB').then((importResult) => {
      this.vocabDB = importResult
      console.log('installDB!')
    })
    */
  }

  public clearVocabDB (): void {
    if (!this.vocabDB) {
      this.vocabDB = new VocabularyDB()
    }
    this.vocabDB?.clearDB()
  }

  public clearDatabase (): Promise<boolean> {
    return new Promise((resolve, reject) => {
      if (!this.vocabDB) {
        reject('vocabDB is not available')
      } else {
        this.vocabDB.clearDB().then(() => {
          resolve(true)
        }).catch(err => {
          reject(err)
        })
      }
    })
  }

  public putAudio (audioData: AudioData): Promise<boolean> {
    return new Promise((resolve, reject) => {
      if (!this.vocabDB) {
        reject('vocabDB is not available')
      } else {
        this.vocabDB.putAudio(audioData).then(() => {
          resolve(true)
        }).catch(err => {
          reject(err)
        })
      }
    })
  }

  public getAudio (audioID: number): Promise<AudioData> {
    return new Promise((resolve, reject) => {
      if (!this.vocabDB) {
        reject('vocabDB is not available')
      } else {
        this.vocabDB.getAudio(audioID).then((data: AudioData) => {
          resolve(data)
        }).catch(err => {
          reject(err)
        })
      }
    })
  }

  public putVocabulary (vocab: VocabularyIndexed): Promise<boolean> {
    return new Promise((resolve, reject) => {
      if (!this.vocabDB) {
        reject('vocabDB is not available')
      } else {
        this.vocabDB.putVocabulary(vocab).then(() => {
          resolve(true)
        }).catch(err => {
          reject(err)
        })
      }
    })
  }

  public putLiebiao (liebiao: LiebiaoIndexed): Promise<boolean> {
    return new Promise((resolve, reject) => {
      if (!this.vocabDB) {
        reject('vocabDB is not available')
      } else {
        this.vocabDB.putLiebiao(liebiao).then(() => {
          resolve(true)
        }).catch(err => {
          reject(err)
        })
      }
    })
  }

  public putTag (tag: TagIndexed): Promise<boolean> {
    return new Promise((resolve, reject) => {
      if (!this.vocabDB) {
        reject('vocabDB is not available')
      } else {
        this.vocabDB.putTag(tag).then(() => {
          resolve(true)
        }).catch(err => {
          reject(err)
        })
      }
    })
  }

  public putPostag (posTag: PosTagIndexed): Promise<boolean> {
    return new Promise((resolve, reject) => {
      if (!this.vocabDB) {
        reject('vocabDB is not available')
      } else {
        this.vocabDB.putPostag(posTag).then(() => {
          resolve(true)
        }).catch(err => {
          reject(err)
        })
      }
    })
  }

  public getPostagCount (): Promise<number> {
    return new Promise((resolve, reject) => {
      if (!this.vocabDB) {
        reject('vocabDB is not available')
      } else {
        this.vocabDB.getPostagCount().then((result: number) => {
          resolve(result)
        }).catch(err => {
          reject(err)
        })
      }
    })
  }

  public getVocabulary (queryParams: VocabularyQueryParams): Promise<VocabularyRequestResult> {
    return new Promise((resolve, reject) => {
      if (!this.vocabDB) {
        console.log('vocabDB is not available')
        reject('vocabDB is not available')
      } else {
        this.vocabDB.getVocabulary(queryParams).then((result) => {
          resolve(result)
        }).catch(err => {
          console.log(err)
          reject(err)
        })
      }
    })
  }

  public getLiebiaos (requestData: LiebiaoRequestData): Promise<LiebiaoRequestResult> {
    return new Promise((resolve, reject) => {
      if (!this.vocabDB) {
        reject('vocabDB is not available')
      } else {
        this.vocabDB.getLiebiaos(requestData).then((result) => {
          resolve(result)
        }).catch(err => {
          reject(err)
        })
      }
    })
  }

  public getTags (queryParams: TagQueryParams): Promise<TagRequestResult> {
    return new Promise((resolve, reject) => {
      if (!this.vocabDB) {
        reject('vocabDB is not available')
      } else {
        this.vocabDB.getTags(queryParams).then((result) => {
          resolve(result)
        }).catch(err => {
          reject(err)
        })
      }
    })
  }

  public hasLocalUnsyncedVocab (): Promise<boolean> {
    if (!this.vocabDB) {
      return Promise.reject('vocabDB is not available')
    } else {
      return this.vocabDB.hasLocalUnsyncedVocab()
    }
  }

  public generateTentIdSafe (tableType: TableType): Promise<number> {
    return new Promise((resolve, reject) => {
      if (!this.vocabDB) {
        reject('vocabDB is not available')
      } else {
        this.vocabDB.generateTentIdSafe(tableType).then((result) => {
          resolve(result)
        }).catch(err => {
          reject(err)
        })
      }
    })
  }
}
