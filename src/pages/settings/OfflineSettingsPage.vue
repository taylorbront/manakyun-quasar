<template>
  <div class="column items-start justify-center full-width q-mx-md">
    <p class="text-h4">Offline Data</p>

    <div v-if="Platform.is.nativeMobile || mobileMode" class="column items-start">
      <!--
      <div class="row justify-between q-my-sm" style="max-width: 450px;">
        <q-btn label="Sync" color="primary" size="0.9em" icon="refresh" @click="syncVocab"/>
      </div>
    -->
      <p class="text-body1">Manakyun features that use offline data can be used without a network connection. Enable the features below you want to use offline.</p>
      <p class="text-body1">Ensure your device has a stable network connection and sufficient power before downloading offline data.</p>

      <div class="column full-width justify-center items-start">
        <div class="row full-width justify-between q-mb-sm" style="max-width: 500px;">
          <p class="text-h5 q-my-none">Offline dictionary</p>
          <q-toggle class="q-ml-xl" dense v-model="offlineState.offlineServices.dictionary.enabled" :disable="dictionaryToggleDisable" color="primary"/>
        </div>
        <p class="q-mb-none text-body1">{{ `Space required: ${DATABASE_SIZE_DICTIONARY}`}}</p>
        <div class="row justify-start items-center">
          <p class="text-body1 q-my-none">Download status: </p>
          <p class="text-body1 q-my-none q-ml-sm">{{ dictionaryDownloadStatus }} <span v-if="offlineState.offlineServices.dictionary.status === 'downloading' || offlineState.offlineServices.dictionary.status === 'paused'">({{ dictionaryDownloadProgress }})</span></p>
          <q-spinner-pie v-if="offlineState.offlineServices.dictionary.status === 'downloading' || offlineState.offlineServices.dictionary.status === 'deleting'" color="primary" size="1.7em" class="q-ml-sm"/>
          <q-icon v-if="offlineState.offlineServices.dictionary.status === 'downloaded'" color="green" size="1.7em" name="download_done" class="q-ml-sm"/>
          <q-icon v-if="offlineState.offlineServices.dictionary.status === 'error'" color="red" size="1.7em" name="error" class="q-ml-sm"/>
          <q-btn v-if="offlineState.offlineServices.dictionary.status === 'error'" color="primary" flat round icon="refresh" class="q-ml-sm" @click="offlineService?.reactivateService('vocabulary_suggestions')"/>
          <q-icon v-if="offlineState.offlineServices.dictionary.status === 'paused' && !globalStore.hasLocalOrInternetConnection" color="red" size="1.7em" name="wifi_off" class="q-ml-sm"/>
          <q-btn class="invisible" disable color="primary" flat round icon="refresh"/>
        </div>
      </div>

      <div class="column full-width justify-center items-start q-mt-lg">
        <div class="row full-width justify-between q-mb-sm" style="max-width: 500px;">
          <p class="text-h5 q-my-none">Offline vocabulary suggestions</p>
          <q-toggle class="q-ml-xl" dense v-model="offlineState.offlineServices.vocabulary_suggestions.enabled" :disable="vocabularySuggToggleDisable" color="primary"/>
        </div>
        <p class="q-mb-none text-body1">{{ `Space required: ${DATABASE_SIZE_VOCABULARY_SUGGESTIONS}`}}</p>
        <div class="row justify-start items-center">
          <p class="text-body1 q-my-none">Download status: </p>
          <p class="text-body1 q-my-none q-ml-sm">{{ vocabSuggestionsDownloadStatus }} <span v-if="offlineState.offlineServices.vocabulary_suggestions.status === 'downloading' || offlineState.offlineServices.vocabulary_suggestions.status === 'paused'">({{ vocabSuggestionsDownloadProgress }})</span></p>
          <q-spinner-pie v-if="offlineState.offlineServices.vocabulary_suggestions.status === 'downloading' || offlineState.offlineServices.vocabulary_suggestions.status === 'deleting'" color="primary" size="1.7em" class="q-ml-sm"/>
          <q-icon v-if="offlineState.offlineServices.vocabulary_suggestions.status === 'downloaded'" color="green" size="1.7em" name="download_done" class="q-ml-sm"/>
          <q-icon v-if="offlineState.offlineServices.vocabulary_suggestions.status === 'error'" color="red" size="1.7em" name="error" class="q-ml-sm"/>
          <q-btn v-if="offlineState.offlineServices.vocabulary_suggestions.status === 'error'" color="primary" flat round icon="refresh" class="q-ml-sm" @click="offlineService?.reactivateService('vocabulary_suggestions')"/>
          <q-icon v-if="offlineState.offlineServices.vocabulary_suggestions.status === 'paused' && !globalStore.hasLocalOrInternetConnection" color="red" size="1.7em" name="wifi_off" class="q-ml-sm"/>
          <q-btn class="invisible" disable color="primary" flat round icon="refresh"/>
        </div>
        <p class="q-mt-md text-body1">When entering new vocabulary, vocabulary suggestions are shown and can be selected. Vocabulary suggestions allow you to enter new vocabulary quickly.</p>
        <div style="flex-shrink: 1;">
        <img src="images/ui/vocabulary_suggestions_small.png" />
        </div>
      </div>

<!--         <div class="row justify-between q-mt-lg" style="max-width: 450px;">
        <p class="text-body1 q-mb-sm q-mt-none">Offline vocabulary</p>
        <q-toggle dense v-model="offlineVocabularyToggle" :disable="offlineState.offlineServices.vocabulary.status === 'syncing'" color="primary" @update:model-value="onOfflineVocabularyToggle"/>
      </div> -->

<!--         <div class="row items-center" style="min-height: 38px;">
        <div v-if="!offlineState.offlineServices.vocabulary || offlineState.offlineServices.vocabulary.status === 'none'">
          <div v-if="vocabularyJobStatus !== 'finished'" class="row items-center">
            <p class="text-body2 text-grey-6 q-my-none">Download size: </p>
            <q-spinner-pie color="primary" size="1.7em" class="q-ml-sm"/>
            <p class="text-grey-6 q-my-none q-ml-sm">Estimating...</p>
          </div>
          <div v-else class="row items-center">
            <p class="q-my-none text-body2 text-grey-6">Download size: {{ vocabularyDLSize > 0 ? humanFileSize(vocabularyDLSize) : 'NA' }}</p>
            <q-btn flat round color="primary" size="0.9em" icon="refresh" @click="getDownloadSizes(false)"/>
          </div>
        </div>
        <div v-else class="row items-center">
            <p class="text-body2 text-grey-6 q-my-none">Last synced: </p>
            <div v-if="offlineState.offlineServices.vocabulary.status === 'syncing' || offlineState.offlineServices.vocabulary.status === 'activating'" class="row items-center">
              <q-spinner-pie color="primary" size="1.7em" class="q-ml-sm"/>
              <p class="text-grey-6 q-my-none q-ml-sm">Syncing...</p>
            </div>
            <div v-else-if="offlineState.offlineServices.vocabulary.status === 'ready' || offlineState.offlineServices.vocabulary.status === 'error'">
              <p class="text-grey-6 q-my-none q-ml-sm">{{ offlineState.offlineServices.vocabulary.last_synced.length > 0 ? offlineState.offlineServices.vocabulary.last_synced : 'NA' }}</p>
            </div>
        </div>
      </div> -->

      <div class="column q-mt-lg">
        <p class="text-h5">Offline lessons</p>
        <p class="q-mt-sm q-mb-none text-body2 text-grey-6">Lessons can also be downloaded individually using the <q-icon name="download_for_offline" size="sm" color="green" class="q-mx-none"/>
          button at the top of each lesson page.
        </p>
        <div class="q-pa-md full-width">
          <q-table
            flat bordered
            :rows="lessonRows"
            :columns="lessonColHeaders"
            row-key="lesson"
            selection="multiple"
            v-model:selected="selectedLessons"
          >
          <template v-slot:body-cell-action="props">
            <q-td key="action" :props="props">
              <q-btn round color="red" size="md" icon="delete" class="q-mx-sm" />
              <q-btn flat round color="green" size="1.5em" icon="download_for_offline" class="q-mx-sm"/>
            </q-td>
          </template>
          </q-table>
        </div>
      </div>

    </div>

    <!-- offlineMode is not available -->
    <div v-else>
      <p>To use Manakyun offline, download the Manakyun app on your iOS or Android.</p>
      <p>A premium account is required.</p>
    </div>

  </div> <!-- end of main div -->

</template>

<script setup lang="ts">
import { ref, inject, computed, watch, nextTick } from 'vue'
import { storeToRefs } from 'pinia'
import { useGlobalStore } from '@/stores/global-store'
import { OFFLINE_SERVICE_KEY } from '@/services/keys'
import type { OfflineService } from '@/services/offline/OfflineService'
// import type { HttpService } from '@/services/http/HttpService'
import { QTableProps, Platform, useQuasar, Notify } from 'quasar'
import { ExportVocabularyJobMeta, JobStatus, Nullable } from '@/types'
// import OfflineModeOptions from '@/components/settings/offline/OfflineModeOptions.vue'
import { humanFileSize, rxref } from '@/helpers/helpers'
import { Subscription } from 'rxjs'
import { useI18n } from 'vue-i18n'
import { DATABASE_SIZE_VOCABULARY_SUGGESTIONS, DATABASE_SIZE_DICTIONARY } from '@/applicationSettings'

const offlineService = inject<Nullable<OfflineService>>(OFFLINE_SERVICE_KEY, null)
/* if (!offlineService) {
  throw new Error('Service [OfflineService] is missing')
} */

// const httpService = inject<HttpService>(HTTP_SERVICE_KEY)
const globalStore = useGlobalStore()
const { offlineState, offlineServiceStatus } = storeToRefs(globalStore)
const $i18n = useI18n()
const $q = useQuasar()
const offlineDictionaryToggle = rxref<boolean>(offlineState.value.offlineServices.dictionary.enabled)

const mobileMode = ref(process.env.MOBILE_MODE)
// const audioId = ref(1)
const selectedLessons = ref([])
// const vocabularyJobStatus = ref('none' as JobStatus)
// const vocabularyDLSize = ref(0)
let serviceErrorNotif: Nullable<ReturnType<typeof Notify.create>> = null

const vocabSuggestionsDownloadStatus = computed(() => {
  if (offlineState.value.offlineServices.vocabulary_suggestions.status === 'downloaded') return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.downloaded')
  if (offlineState.value.offlineServices.vocabulary_suggestions.status === 'downloading') return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.downloading')
  if (offlineState.value.offlineServices.vocabulary_suggestions.status === 'pending') return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.pending')
  if (offlineState.value.offlineServices.vocabulary_suggestions.status === 'error') return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.error')
  if (offlineState.value.offlineServices.vocabulary_suggestions.status === 'deleting') return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.deleting')
  if (offlineState.value.offlineServices.vocabulary_suggestions.status === 'paused') return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.paused')
  return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.none')
})

const dictionaryDownloadStatus = computed(() => {
  if (offlineState.value.offlineServices.dictionary.status === 'downloaded') return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.downloaded')
  if (offlineState.value.offlineServices.dictionary.status === 'downloading') return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.downloading')
  if (offlineState.value.offlineServices.dictionary.status === 'pending') return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.pending')
  if (offlineState.value.offlineServices.dictionary.status === 'error') return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.error')
  if (offlineState.value.offlineServices.dictionary.status === 'deleting') return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.deleting')
  if (offlineState.value.offlineServices.dictionary.status === 'paused') return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.paused')
  return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.none')
})

const percentFormatter = new Intl.NumberFormat('en', {
  style: 'percent'
})

const vocabSuggestionsDownloadProgress = computed(() => {
  const progress = offlineState.value.offlineServices.vocabulary_suggestions.download_progress
  return percentFormatter.format(progress)
})

const dictionaryDownloadProgress = computed(() => {
  const progress = offlineState.value.offlineServices.dictionary.download_progress
  return percentFormatter.format(progress)
})

const dictionaryToggleDisable = computed(() => {
  return offlineState.value.offlineServices.dictionary.status === 'deleting' || (offlineState.value.offlineServices.dictionary.status === 'pending' && !offlineState.value.offlineServices.dictionary.enabled)
})

const vocabularySuggToggleDisable = computed(() => {
  return offlineState.value.offlineServices.vocabulary_suggestions.status === 'deleting' || (offlineState.value.offlineServices.vocabulary_suggestions.status === 'pending' && !offlineState.value.offlineServices.vocabulary_suggestions.enabled)
})

// const exportJobSub: Nullable<Subscription> = null
// const reCheckDownloadSizes = false

// if (offlineService && !offlineVocabularyToggle.value) getDownloadSizes()

const lessonColHeaders: QTableProps['columns'] = [
  { name: 'lesson', label: 'Lesson', field: 'lesson', align: 'left', sortable: true },
  { name: 'size', label: 'Size', field: 'size', align: 'left', sortable: true },
  { name: 'action', label: 'Action', field: 'action', align: 'left' }
]

const lessonRows = [
  { lesson: 'Going to the market', size: '700  KB', action: 'lots' },
  { lesson: 'Buying fruit', size: '700  KB', action: 'lots' },
  { lesson: 'Meeting friends', size: '700  KB', action: 'lots' }
]

watch(() => offlineState.value.offlineServices.vocabulary_suggestions.enabled, () => {
  if (!offlineService) throw new Error('OfflineService missing')
  if (offlineState.value.offlineServices.vocabulary_suggestions.enabled) offlineService.activateService('vocabulary_suggestions')
  else offlineService.deactivateService('vocabulary_suggestions')
})

watch(() => offlineState.value.offlineServices.dictionary.enabled, () => {
  if (!offlineService) throw new Error('OfflineService missing')
  if (offlineState.value.offlineServices.dictionary.enabled) offlineService.activateService('dictionary')
  else offlineService.deactivateService('dictionary')
})

watch(offlineServiceStatus, () => {
  console.log(`offlineServiceStatus: ${offlineServiceStatus.value}`)
  if (offlineServiceStatus.value === 'error') {
    if (serviceErrorNotif === null) {
      nextTick(() => {
        serviceErrorNotif = $q.notify({
          timeout: 0,
          type: 'negative',
          position: 'bottom',
          message: $i18n.t('OfflineSettingsPage.notifications.service.status.error'),
          actions: [
            {
              label: $i18n.t('OfflineSettingsPage.actions.restart_downloads'),
              color: 'white',
              handler: () => {
                if (!offlineService) throw new Error('OfflineService missing')
                offlineService?.restartQueueProcessing()
              }
            },
            {
              label: $i18n.t('OfflineSettingsPage.actions.close'),
              color: 'white',
              handler: () => {
                if (!offlineService) throw new Error('OfflineService missing')
                if (serviceErrorNotif) serviceErrorNotif()
              }
            }
          ]
        })
      })
    }
  } else if (offlineServiceStatus.value === 'okay') {
    if (serviceErrorNotif !== null) {
      serviceErrorNotif()
      serviceErrorNotif = null
    }
  }
})

function onBackButton (): boolean {
  return false
}

/* function onOfflineVocabularyToggle (): void {
  if (!offlineService) {
    throw new Error('Offline service not available')
  }
  if (offlineVocabularyToggle.value) {
    offlineService.enableVocabularyService().catch(() => {
      offlineVocabularyToggle.value = false
      vocabularyJobStatus.value = 'error'
    })
  } else {
    if (offlineState.value.offlineServices.vocabulary.status === 'unsycned' || offlineState.value.offlineServices.vocabulary.status === 'syncing') {
      confirmVocabularyDisable.value = true
      offlineVocabularyToggle.value = true
    } else {
      offlineService.disableVocabularyService()
    }
  }
}

function disableOfflineVocabulary (): void {
  if (!offlineService) {
    throw new Error('Service offlineService is missing')
  }
  offlineVocabularyToggle.value = false
  confirmVocabularyDisable.value = false
  reCheckDownloadSizes = true
  offlineService.disableVocabularyService()
}

// TODO check if any offline service is activating/deactivating, then continue activating/deactivation (this needs to be done in App.vue)
function getDownloadSizes (refresh = false): void {
  if (!offlineService) {
    throw new Error('Service offlineService is missing')
  }
  vocabularyJobStatus.value = 'none'
  vocabularyDLSize.value = 0
  console.log('getDownloadSizes')
  exportJobSub = offlineService.exportVocabularyJob().subscribe({
    next: (vocabJobStatus: ExportVocabularyJobMeta) => {
      vocabularyDLSize.value = vocabJobStatus.size
      console.log(vocabJobStatus)
    },
    complete: () => {
      const delayTime = refresh ? 6000 : 0
      setTimeout(() => {
        console.log('finished')
        vocabularyJobStatus.value = 'finished'
        exportJobSub?.unsubscribe()
      }, delayTime)
    },
    error: () => {
      vocabularyJobStatus.value = 'none'
      exportJobSub?.unsubscribe()
    }
  })
}

onUnmounted(() => {
  if (exportJobSub) {
    exportJobSub.unsubscribe()
    if (!offlineService) {
      throw new Error('Service offlineService is missing')
    }
    offlineService.abortExportVocabularyJob()
  }
})

function disableOfflineMode (): void {
  if (!offlineService) {
    throw new Error('Service offlineService is missing')
  }
  offlineToggle.value = false
  offlineState.value.offlineMode = false
  reCheckDownloadSizes = true
  offlineService.disableOfflineMode().then(() => {
    offlineVocabularyToggle.value = false
    offlineDictionaryToggle.value = false
  })
}

function onOfflineToggle (): void {
  if (offlineService == null) throw new Error('OfflineModeSettings.vue::offlineModeToggled() offlineService not found')
  if (offlineToggle.value) {
    offlineState.value.offlineMode = offlineToggle.value
    if (offlineService) {
      offlineService.enableOfflineMode()
      if (reCheckDownloadSizes) getDownloadSizes()
    }
  } else {
    offlineToggle.value = true // we're intercepting the disabling of this toggle, so turn it back to true
    confirmOfflineDisable.value = true
  }
} */

defineExpose({
  onBackButton
})

</script>
