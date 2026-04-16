<template>
    <NewVocabularyComponent @on-toggle-form="formToggled" :mockData=true @on-form-submitted="onVocabFromSubmitted"></NewVocabularyComponent>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import NewVocabularyComponent from '@/components/vocabulary/NewVocabularyComponent.vue'
import type NewVocabularyComponentType from '@/components/vocabulary/NewVocabularyComponent.vue'
import { ref, inject } from 'vue'
// import GenericError from '@/components/errors/GenericError.vue'
// import GenericCardSkel from '@/components/loaders/GenericCardSkel.vue'
import { /* ImportedComponent, */ VocabularyRequestData, VocabularyData /* VocabularyRequestResult */ } from '@/types'
import { useQuasar /*, Platform */ } from 'quasar'
// import { useGlobalStore } from '@/stores/global-store'
// import { storeToRefs } from 'pinia'
import { Subscription } from 'rxjs'
import { gracefulLoad } from '@/helpers/helpers'
import { VOCABULARY_SERVICE_KEY /*, OFFLINE_SERVICE_KEY */ } from '@/services/keys'
import { VocabularyService } from '@/services/vocabulary/VocabularyService'
// import { OfflineService } from '@/services/offline/OfflineService'
import { useI18n } from 'vue-i18n'

// const offlineService = inject<Ref<Nullable<OfflineService>>>(OFFLINE_SERVICE_KEY)
const vocabularyService = inject<VocabularyService>(VOCABULARY_SERVICE_KEY)

if (vocabularyService === undefined) {
  throw new Error('VocabularyService not found')
}

const router = useRouter()
const $q = useQuasar()
const $i18n = useI18n()
// const globalStore = useGlobalStore()
// const { userSettings } = storeToRefs(globalStore)
const newVocabComp = ref<InstanceType<typeof NewVocabularyComponentType> | null>(null)

function onVocabFromSubmitted (newVocabData: VocabularyData, closeWindow: boolean) {
  console.log('vocab form received')
  if (vocabularyService === undefined) {
    throw new Error('VocabularyService not found')
  }
  const vocabPageRequest: VocabularyRequestData = {
    new_vocab_data: [newVocabData]
  }
  const vocabRequest = vocabularyService.requestVocabulary(vocabPageRequest).then((/* result: VocabularyRequestResult */) => {
    $q.notify({
      type: 'positive',
      message: $i18n.t('vocabulary.created.success')
    })
  }).catch((err) => {
    console.log(err)
    $q.notify({
      type: 'negative',
      message: $i18n.t('vocabulary.created.failed')
    })
  })
  const newVocabSub: Subscription = gracefulLoad(vocabRequest).subscribe({
    next: (val: boolean) => {
      if (newVocabComp.value) {
        if (closeWindow) {
          newVocabComp.value.submitAndCloseloading = val
        } else {
          newVocabComp.value.submitLoader = val
        }
      }
    },
    error: () => {
      if (newVocabComp.value) {
        newVocabComp.value.submitAndCloseloading = false
        newVocabComp.value.submitLoader = false
      }
      newVocabSub.unsubscribe()
    },
    complete: () => {
      if (newVocabComp.value) {
        newVocabComp.value.submitAndCloseloading = false
        newVocabComp.value.submitLoader = false
      }
      newVocabSub.unsubscribe()
    }
  })
}

function formToggled (val: boolean) {
  if (!val) goBack()
}

function goBack () {
  router.go(-1)
}
</script>
