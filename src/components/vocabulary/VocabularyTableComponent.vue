<template>
    <div v-if="vocabularyLoading" class="column justify-center items-center" style="flex-grow: 1;">
      <GenericCardSkel />
    </div>
    <div v-else-if="vocabularyLoadFinished" class="row full-width relative-position" style="display: grid;">
      <div v-if="vocabularyData && vocabularyData.length > 0" class="vocab-card-container full-width" style="grid-row: 1; grid-column: 1;">
        <div v-for="vocabulary in vocabularyData" :key="vocabulary.local_id" class="vocab-card row justify-center items-center">
          <div class="vocab-inner-cont">
            <VocabularyCardComponent :vocabulary="vocabulary" @on-delete-vocab="onDeleteVocab(vocabulary)" @on-edit-vocab-form="openEditVocabForm(vocabulary)"/>
          </div>
        </div>
      </div>
      <div v-else class="row items-center justify-center">
        <div class="row items-center justify-center">
          <img :src="appMode ? 'images/app_mode/no-vocabulary.jpg' : 'images/no-vocabulary.jpg'">
          <p class="text-center text-body1">You have no vocabulary.</p>
        </div>
      </div>
      <div style="grid-row: 1; grid-column: 1;" class="fit row justify-center items-start relative no-pointer-events" :class="{'dimmed':vocabularyRefreshing}">
        <div class="column justify-end" style="position: sticky; top: 0px; height: 180px; width: 80px;">
          <q-spinner v-show="vocabularyRefreshing" color="primary" size="6em" />
        </div>
      </div>
    </div>

  <MKDialoge v-model="deleteVocabForm" :cardClasses="popupDialogClasses">
    <div class="column q-pa-md">
      <p class="q-mb-none ui-fsize-13">Delete vocabulary</p>
      <p class="q-mb-none ui-fsize-1">The following vocabulary will be deleted:</p>
      <q-card v-if="cachedVocab" flat square class="column no-wrap fit q-pa-sm bg-vocab-card q-mt-md">
        <p class="q-my-none jp-text jp-fsize-14 ruby-text ruby-fsize-11"><span v-html="tokensToRuby(cachedVocab.head.token_stream)"></span></p>
        <div v-if="cachedVocab.translations" class="row justify-start">
          <p v-for="(translation, index) in cachedVocab.translations" :key="`translations_${index}`" class="text-body1 ui-fsize-11 q-my-none" :class="{'q-pr-sm': index < cachedVocab.translations.length}">
            <span >
              {{ index > 0 ? " " : "" }}<sup class="sentence_index q-pr-sm">{{index+1}}</sup>{{ translation }}
            </span>
          </p>
        </div>
      </q-card>
      <div class="row justify-around q-mt-md">
        <q-btn label="Delete" class="btn-filled ui-fsize-1" :loading="deleteActionLoading" @click="doDeleteVocab"/>
        <q-btn label="Cancel" class="btn-filled negative ui-fsize-1" :disable="deleteActionLoading" @click="deleteVocabForm = false"/>
      </div>
    </div>
  </MKDialoge>

</template>

<script setup lang="ts">
import { shallowRef, inject, ref, Ref, onBeforeUnmount, computed } from 'vue'
import { VOCABULARY_SERVICE_KEY, PLATFORM_APP_MODE } from '@/services/keys'
import type { VocabularyService } from '@/services/vocabulary/VocabularyService'
import { VocabularyQueryParams, Vocabulary, VocabularyQueryResult, Nullable } from '@/types'
import { gracefulLoad, tokensToRuby } from '@/helpers/helpers'
import GenericCardSkel from '../loaders/GenericCardSkel.vue'
import { VOCABULARY_SORT_COLUMN } from '@/enums'
import { Subscription } from 'rxjs'
import VocabularyCardComponent from '@/components/vocabulary/VocabularyCardComponent.vue'
import MKDialoge from '@/components/dialogs/MKDialog.vue'
import { useQuasar } from 'quasar'
import { useAudioStore } from '@/stores/audio_store'
import { useI18n } from 'vue-i18n'

const vocabularyServiceAsync = inject<Promise<VocabularyService>>(VOCABULARY_SERVICE_KEY)
const appMode = inject<boolean>(PLATFORM_APP_MODE)

if (vocabularyServiceAsync === undefined) {
  throw new Error('vocabularyServiceAsync not found')
}

type EmitTypes = {
  (e: 'onEditVocabForm', vocab: Vocabulary): void,
}
const emit = defineEmits<EmitTypes>()

const $q = useQuasar()
const $i18n = useI18n()
const audioStore = useAudioStore()
const vocabularyLoading = ref(false)
const vocabularyLoadFinished = ref(false)
const vocabularyRefreshing = ref(false)
let vocabularyRefreshingStatusSub: Nullable<Subscription> = null
const queryResultCount = inject<Ref<number>>('queryResultCount', ref(0))
const deleteVocabForm = ref(false)
const cachedVocab: Ref<Nullable<Vocabulary>> = ref(null)
const deleteActionLoading = ref(false)

function openEditVocabForm (vocab: Vocabulary): void {
  emit('onEditVocabForm', vocab)
}

const popupDialogClasses = computed(() => {
  return {
    'dialog-desktop-width': true,
    'full-width': appMode
  }
})

const vocabularyData = shallowRef<Array<Vocabulary>>()

// TODO successive pages need to use query_count = 'none'
const vocabularyQueryParams: VocabularyQueryParams = {
  page: 0,
  page_size: 30,
  sort_order: 'desc',
  sort_column: VOCABULARY_SORT_COLUMN.DATE_CREATED,
  query_count: 'all_vocab'
}

const initialLoad = new Promise<VocabularyQueryResult>((resolve, reject) => {
  vocabularyServiceAsync.then((vocabularyService) => {
    vocabularyService.getVocabulary(vocabularyQueryParams).then((vocabularyQeuryResult: VocabularyQueryResult) => {
      resolve(vocabularyQeuryResult)
    })
  }).catch(err => {
    reject(err)
  })
})

const initialLoaderSub = gracefulLoad(initialLoad).subscribe({
  next: ({ emitted: vocabularyQeuryResult, loader }) => {
    if (vocabularyQeuryResult) {
      queryResultCount.value = vocabularyQeuryResult.query_result.total
      vocabularyData.value = vocabularyQeuryResult.vocabulary_data
    }
    vocabularyLoading.value = loader
  },
  error: () => {
    vocabularyLoading.value = false
    vocabularyLoadFinished.value = true
    initialLoaderSub?.unsubscribe()
  },
  complete: () => {
    vocabularyLoadFinished.value = true
    vocabularyLoading.value = false
    initialLoaderSub?.unsubscribe()
  }
})

function refreshVocabPage (vocabularyQueryResult: Nullable<VocabularyQueryResult> = null, forceRefreshIcon = false) {
  if (vocabularyQueryResult) {
    vocabularyData.value = vocabularyQueryResult.vocabulary_data
  } else {
    const refreshAction = new Promise<boolean>((resolve, reject) => {
      if (vocabularyServiceAsync === undefined) throw new Error('VocabularyService not found')
      vocabularyServiceAsync.then((vocabularyService) => {
        vocabularyService.getVocabulary(vocabularyQueryParams).then((vocabPageResult: VocabularyQueryResult) => {
          queryResultCount.value = vocabPageResult.query_result.total
          vocabularyData.value = vocabPageResult.vocabulary_data
          resolve(true)
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    })

    const gracefullRefreshAction = () => {
      if (forceRefreshIcon) return gracefulLoad(refreshAction, 0, 1000)
      else return gracefulLoad(refreshAction)
    }

    vocabularyRefreshingStatusSub = gracefullRefreshAction().subscribe({
      next: ({ loader }) => {
        vocabularyRefreshing.value = loader
      },
      error: (err) => {
        console.error(err)
        vocabularyRefreshing.value = false
        vocabularyRefreshingStatusSub?.unsubscribe()
      },
      complete: () => {
        vocabularyRefreshing.value = false
        vocabularyRefreshingStatusSub?.unsubscribe()
      }
    })
  }
}

function onDeleteVocab (vocab: Vocabulary) {
  cachedVocab.value = vocab
  deleteVocabForm.value = true
}

function doDeleteVocab () {
  if (vocabularyServiceAsync === undefined) throw new Error('VocabularyService not found')

  const vocabAction = new Promise<boolean>((resolve, reject) => {
    vocabularyServiceAsync.then(vocabularyService => {
      if (!cachedVocab.value) throw new Error('onDeleteVocab deleteVocabCache is empty')
      vocabularyService.deleteVocabulary(cachedVocab.value).then(() => {
        if (!cachedVocab.value) throw new Error('onDeleteVocab deleteVocabCache is empty')
        audioStore.audioActionRequest$.next({ action: 'stopIfNeeded', vocabLocalID: cachedVocab.value.local_id })
        deleteVocabForm.value = false
        $q.notify({
          type: 'positive',
          message: $i18n.t('VocabularyPage.notifications.vocabulary.deleted.success.singular')
        })
        resolve(true)
      }).catch((err: Error) => {
        console.error(err)
        $q.notify({
          type: 'negative',
          message: $i18n.t('VocabularyPage.notifications.vocabulary.deleted.failed.singular')
        })
        reject(err)
      })
    })
  })

  const newVocabSub: Subscription = gracefulLoad(vocabAction).subscribe({
    next: ({ loader }) => {
      deleteActionLoading.value = loader
    },
    error: () => {
      deleteActionLoading.value = false
      newVocabSub.unsubscribe()
    },
    complete: () => {
      console.log('complete')
      deleteActionLoading.value = false
      if (!cachedVocab.value) throw new Error('onDeleteVocab deleteVocabCache is empty')
      if (vocabularyData.value) {
        let deleteIndex = -1
        for (let i = 0; i < vocabularyData.value.length; i++) {
          if (vocabularyData.value[i].local_id === cachedVocab.value.local_id) {
            deleteIndex = i
            break
          }
        }
        if (deleteIndex >= 0) {
          console.log('arranging vocabularyData')
          vocabularyData.value.splice(deleteIndex, 1)
          vocabularyData.value = [...vocabularyData.value]
        }
        cachedVocab.value = null
      }
    }
  })
}

defineExpose({
  vocabularyQueryParams,
  refreshVocabPage
})

onBeforeUnmount(() => {
  if (vocabularyRefreshingStatusSub) vocabularyRefreshingStatusSub.unsubscribe()
})
</script>

<style>
@media (min-width: 560px) {
  .vocab-card-container {
    display: grid;
    gap: 20px;
    grid-template-columns: repeat(auto-fill, minmax(480px, 1fr));
    justify-content: space-around;
  }
}

@media (max-width: 559px) {
  .vocab-card-container {
    display: column;
    align-items: center;
    justify-content: center;
  }
  .vocab-card {
    margin-bottom: 20px;
  }
}

.vocab-inner-cont {
  width: 100%;
  height: 100%;
}

</style>
