<template>

  <div v-if="appMode" class="column items-start justify-center full-width">
    <VocabularyTablePage v-if="!vocabFormOpen" ref="vocabTablePage" @on-new-vocab-form="toggleNewVocabForm(true)" @on-edit-vocab-form="openEditVocabForm" @on-delete-vocab="onDeleteVocabEmitted"></VocabularyTablePage>
    <NewVocabularyComponent v-if="vocabFormOpen" :edit-mode="editMode" @on-edit-vocab-submitted="onEditVocabFromSubmitted" @on-new-vocab-submitted="onNewVocabFromSubmitted" ref="newVocabComp" @on-advanced-options-toggled="advancedOptionsToggled"
      @on-toggle-form="toggleNewVocabForm" />
  </div>
  <div v-else class="row fit justify-center items-start no-wrap">
    <div class="flex-grow">
      <VocabularyTablePage ref="vocabTablePage" @on-new-vocab-form="toggleNewVocabForm(true)" @on-edit-vocab-form="openEditVocabForm" @on-delete-vocab="onDeleteVocabEmitted"></VocabularyTablePage>
      <MKDialoge v-model="vocabFormOpen" :card-classes="newVocabWrapperClasses" :persistent="keepOpen" :full-height="advancedOptionsOpen" @hide="onNewVocabDialogHide">
          <NewVocabularyComponent :edit-mode="editMode" @on-edit-vocab-submitted="onEditVocabFromSubmitted" @on-new-vocab-submitted="onNewVocabFromSubmitted" ref="newVocabComp" @on-advanced-options-toggled="advancedOptionsToggled"
              @on-toggle-form="toggleNewVocabForm" :dialoge-open-model="vocabFormOpen"/>
      </MKDialoge>
    </div>
    <div v-if="appState.showAds && $q.screen.gt.lg" :class="{'q-px-lg': $q.screen.lt.xl}" class="skyscraper-container row justify-center items-center">
      <div class="google-ads-skyscraper-thick row justify-center items-center">
        <p>Google Ads</p>
      </div>
    </div>
  </div>

</template>

<style lang="scss">
.new-vocab-wrapper {
  width: 90vw;
  @media (max-width: $breakpoint-md-min) {
    max-width: 700px !important;
  }
  @media (min-width: $breakpoint-md-min) {
    width: 90vw; max-width: 1100px !important;
  }
}
</style>

<style lang="scss">
.skyscraper-container {
  @media (min-width: $breakpoint-xl-min) {
    width: 340px;
    height: 100vh;
  }
}
</style>

<script setup lang="ts">
import VocabularyTablePage from '@/pages/vocabulary/VocabularyTablePage.vue'
import type NewVocabularyComponentType from '@/components/vocabulary/NewVocabularyComponent.vue'
import { defineAsyncComponent, ref, inject, onUnmounted, watch, computed, Ref, provide } from 'vue'
// import GenericError from '@/components/errors/GenericError.vue'
// import GenericCardSkel from '@/components/loaders/GenericCardSkel.vue'
import { Nullable, NewVocabularyData, VocabularySyncState, ToolbarConfig, Vocabulary, EditVocabularyData } from '@/types'
import { useQuasar } from 'quasar'
import { useGlobalStore } from '@/stores/global-store'
import { storeToRefs } from 'pinia'
import { Subscription } from 'rxjs'
import { gracefulLoad, tokensToRuby } from '@/helpers/helpers'
import { VOCABULARY_SERVICE_KEY, OFFLINE_SERVICE_KEY, PLATFORM_APP_MODE } from '@/services/keys'
import type { VocabularyService } from '@/services/vocabulary/VocabularyService'
import { OfflineService } from '@/services/offline/OfflineService'
import { useI18n } from 'vue-i18n'
import MKDialoge from '@/components/dialogs/MKDialog.vue'
import { useAudioStore } from '@/stores/audio_store'

const offlineService = inject<Nullable<OfflineService>>(OFFLINE_SERVICE_KEY, null)
const vocabularyServiceAsync = inject<Promise<VocabularyService>>(VOCABULARY_SERVICE_KEY)
const appMode = inject<boolean>(PLATFORM_APP_MODE)

if (vocabularyServiceAsync === undefined) {
  throw new Error('vocabularyServiceAsync not found')
}
if (appMode === undefined) {
  throw new Error('appMode injected var is missing')
}

const newVocabWrapperClasses = computed(() => {
  return {
    'new-vocab-wrapper': true
  }
})
const popupDialogClasses = computed(() => {
  return {
    'dialog-desktop-width': true,
    'full-width': appMode
  }
})

const $q = useQuasar()
const $i18n = useI18n()
const globalStore = useGlobalStore()
const audioStore = useAudioStore()
const { userSettings, appState } = storeToRefs(globalStore)
const vocabTablePage = ref<InstanceType<typeof VocabularyTablePage> | null>(null)
const newVocabComp = ref<InstanceType<typeof NewVocabularyComponentType> | null>(null)
const vocabFormOpen = ref(false)
const advancedOptionsOpen = ref(false)
let vocabReceiver: Nullable<Subscription> = null
const keepOpen = ref(false)
const pageToolbarConfig: ToolbarConfig = {
  title: $i18n.t('VocabularyPage.title.app_mode'),
  icon: 'menu',
  mode: 'menu',
  iconLabel: $i18n.t('MainPage.toolbar.icon_label'),
  btnCallback: globalStore.toggleLeftDrawer
}
const newVocabToolbarConfig: ToolbarConfig = {
  title: 'New Vocabulary',
  icon: 'arrow_back',
  iconLabel: 'Back',
  mode: 'back',
  btnCallback: onBackButton
}
const editVocabToolbarConfig: ToolbarConfig = {
  title: 'Edit Vocabulary',
  icon: 'arrow_back',
  iconLabel: 'Back',
  mode: 'back',
  btnCallback: onBackButton
}
const editMode = ref(false)
const editVocab: Ref<Nullable<Vocabulary>> = ref(null)
const deleteVocabCache: Ref<Nullable<Vocabulary>> = ref(null)
const deleteVocabForm = ref(false)
provide('editVocab', editVocab)

if (appMode) {
  globalStore.setToolbarConfig(pageToolbarConfig)
}

if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persist().then((persistent) => {
    if (persistent) {
      console.log('Storage is persistent.')
    } else {
      console.log('Storage is not persistent.')
    }
  })
}

function onBackButton (): boolean {
  if (appMode) {
    if (vocabFormOpen.value) {
      toggleNewVocabForm(false)
      globalStore.setToolbarConfig(pageToolbarConfig)
      return true
    }
  }
  return false
}

if (offlineService) {
  vocabReceiver = offlineService.vocabularyServiceCaster.subscribe({
    next: (vocabServiceEvent: VocabularySyncState) => {
      console.log('vocab state changed!')
      console.log(vocabServiceEvent)
      if (vocabServiceEvent.previous_status === 'syncing' && vocabServiceEvent.current_status === 'ready') {
        console.log('synced! refresh vocab page...')
        if (!vocabTablePage.value || !vocabTablePage.value.vocabTableComp) throw new Error('vocabTablePage not found')
        vocabTablePage.value?.vocabTableComp?.refreshVocabPage()
      }
    }
  })
}

watch(() => newVocabComp?.value?.forcePersistant,
  () => {
    if (newVocabComp?.value) keepOpen.value = newVocabComp.value.forcePersistant
  })

function onDeleteVocabEmitted (deleteVocab: Vocabulary) {
  deleteVocabCache.value = deleteVocab
  deleteVocabForm.value = true
}

function onEditVocabFromSubmitted (editVocabData: EditVocabularyData) {
  const vocabAction = new Promise<boolean>((resolve, reject) => {
    if (vocabularyServiceAsync === undefined) throw new Error('VocabularyService not found')
    vocabularyServiceAsync.then(vocabularyService => {
      vocabularyService.updateVocabulary(editVocabData).then(() => {
        audioStore.audioActionRequest$.next({ action: 'stopIfNeeded', vocabLocalID: editVocabData.local_id })
        toggleNewVocabForm(false, true)
        editVocab.value = null
        editMode.value = false
        $q.notify({
          type: 'positive',
          message: $i18n.t('VocabularyPage.notifications.vocabulary.edited.success')
        })
        resolve(true)
      }).catch((err: Error) => {
        console.error(err)
        $q.notify({
          type: 'negative',
          message: $i18n.t('VocabularyPage.notifications.vocabulary.edited.failed')
        })
        reject(err)
      })
    })
  })

  const newVocabSub: Subscription = gracefulLoad(vocabAction).subscribe({
    next: ({ loader }) => {
      if (newVocabComp.value) {
        newVocabComp.value.submitLoader = loader
      }
    },
    error: () => {
      if (newVocabComp.value) {
        newVocabComp.value.submitLoader = false
      }
      newVocabSub.unsubscribe()
    },
    complete: () => {
      if (newVocabComp.value) {
        newVocabComp.value.submitLoader = false
      }
      if (!vocabTablePage?.value?.vocabTableComp) throw new Error('VocabularyPage - vocabTableComp not found')
      vocabTablePage.value.vocabTableComp.refreshVocabPage()
      newVocabSub.unsubscribe()
    }
  })
}

function onNewVocabFromSubmitted (newVocabData: NewVocabularyData, keepOpen: boolean) {
  const vocabAction = new Promise<boolean>((resolve, reject) => {
    if (vocabularyServiceAsync === undefined) throw new Error('VocabularyService not found')
    vocabularyServiceAsync.then(vocabularyService => {
      vocabularyService.addVocabulary(newVocabData).then(() => {
        if (!keepOpen) {
          toggleNewVocabForm(false, true)
        }
        $q.notify({
          type: 'positive',
          message: $i18n.t('VocabularyPage.notifications.vocabulary.created.success')
        })
        resolve(true)
      }).catch((err: Error) => {
        console.error(err)
        $q.notify({
          type: 'negative',
          message: $i18n.t('VocabularyPage.notifications.vocabulary.created.failed')
        })
        reject(err)
      })
    })
  })

  const newVocabSub: Subscription = gracefulLoad(vocabAction).subscribe({
    next: ({ loader }) => {
      if (newVocabComp.value) {
        newVocabComp.value.submitLoader = loader
      }
    },
    error: () => {
      if (newVocabComp.value) {
        newVocabComp.value.submitLoader = false
      }
      newVocabSub.unsubscribe()
    },
    complete: () => {
      if (newVocabComp.value) {
        newVocabComp.value.submitLoader = false
      }
      if (keepOpen) {
        if (!vocabTablePage?.value?.vocabTableComp) throw new Error('VocabularyPage - vocabTableComp not found')
        vocabTablePage.value.vocabTableComp.refreshVocabPage()
      }
      newVocabSub.unsubscribe()
    }
  })
}

function toggleNewVocabForm (isOpen: boolean, refreshTable = false) {
  editVocab.value = null
  editMode.value = false
  vocabFormOpen.value = isOpen
  if (appMode) {
    if (isOpen) {
      globalStore.setToolbarConfig(newVocabToolbarConfig)
    }
  }
  if (userSettings.value.new_vocab_form.alwaysShowMore) {
    advancedOptionsOpen.value = true
  }
  if (refreshTable) {
    if (!vocabTablePage?.value?.vocabTableComp) throw new Error('VocabularyPage - vocabTableComp not found')
    vocabTablePage.value.vocabTableComp.refreshVocabPage()
  }
}

function openEditVocabForm (vocab: Vocabulary) {
  editVocab.value = vocab
  editMode.value = true
  advancedOptionsOpen.value = true
  vocabFormOpen.value = true
  if (appMode) {
    globalStore.setToolbarConfig(editVocabToolbarConfig)
  }
}

function advancedOptionsToggled (opened: boolean) {
  advancedOptionsOpen.value = opened
  // keepOpen.value = advancedOptionsOpen.value
}

function onNewVocabDialogHide () {
  advancedOptionsOpen.value = false
}

const NewVocabularyComponent = defineAsyncComponent(() => {
  return import(/* webpackPrefetch: true */ '@/components/vocabulary/NewVocabularyComponent.vue')
})

defineExpose({
  onBackButton
})

onUnmounted(() => {
  vocabReceiver?.unsubscribe()
})

</script>
