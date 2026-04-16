// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
/* eslint-disable */
import { boot } from 'quasar/wrappers'
// import { ref, Ref } from 'vue'
import { OFFLINE_SERVICE_KEY } from '@/services/keys'
import type { OfflineService } from '@/services/offline/OfflineService'
import type { DatabaseService } from '@/services/database/DatabaseService'
import type { ParsingService } from '@/services/offline/ParsingService'
import { Nullable } from '@/types'
import { httpService, storageService, settingsService, vocabularyService, audioService } from '@/boot/init'

let databaseService: Nullable<DatabaseService> = null
let parsingService: Nullable<ParsingService> = null
let offlineService: Nullable<OfflineService> = null

export default boot(async ({ app /*, router */ }) => {
  const dbServ = await import('@/services/database/DatabaseService')
  databaseService = new dbServ.DatabaseService()
  const offlineServiceModule = await import('@/services/offline/OfflineService')
  const parsServ = await import('@/services/offline/ParsingService')
  parsingService = new parsServ.ParsingService()
  const offlineServiceObj: OfflineService = new offlineServiceModule.OfflineService(httpService, storageService, databaseService, settingsService, parsingService)
  offlineService = offlineServiceObj
  vocabularyService.setOfflineService(offlineServiceObj)
  audioService.setOfflineService(offlineServiceObj)

  app.provide(OFFLINE_SERVICE_KEY, offlineService)
})
