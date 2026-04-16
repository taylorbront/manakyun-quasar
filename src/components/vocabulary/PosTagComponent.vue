<template>
<div class="fit column justify-start items-start no-wrap">
  <p class="q-my-none ui-fsize-12 q-pt-sm q-pl-md q-mb-sm">Select Part-of-Speech Tags</p>
  <OverlayScrollbarsComponent defer :options="scrollBarOptionsOverride">
    <div class="full-width column justify-start no-wrap q-pl-md">
      <p class="q-my-none ui-fsize-1">The part-of-speech tag identifies the grammatical category of the vocabulary. Manakyun provides two different part-of-speech tags systems
        "Basic" and "JMDICT".
      </p>
      <p class="q-my-none q-pt-sm"><a href="#">About part-of-speech tags</a></p>
    </div>
    <q-list>
      <q-item-label header>Basic part-of-speech tags</q-item-label>
      <q-item v-for="(posTag, index) in posTagsTextbook" v-bind:key="posTag.id" clickable @click="onNodeClicked(posTag, index)" :dense="!appMode">
          <div class="full-width row justify-start items-center" >
            <q-checkbox v-model="posTagSelections[index]" @update:model-value="onSelectionUpdated(posTag, index)"/>
            <q-icon name="sell" class="q-mr-sm"/>
            <p class="q-my-none" :class="{'text-weight-bold': posTagSelections[index], 'selected-tag': posTagSelections[index]}">{{ posTag.title }}</p>
          </div>
      </q-item>
      <q-item-label header>JMDICT part-of-speech tags</q-item-label>
      <q-item v-for="(posTag, index) in posTagsJMDICT" v-bind:key="posTag.id" clickable @click="onNodeClicked(posTag, index + posTagsTextbookCount)" :dense="!appMode">
          <div class="full-width row justify-start items-center" >
            <q-checkbox v-model="posTagSelections[index + posTagsTextbookCount]"/>
            <q-icon name="sell" class="q-mr-sm"/>
            <p class="q-my-none" :class="{'text-weight-bold': posTagSelections[index + posTagsTextbookCount], 'selected-tag': posTagSelections[index + posTagsTextbookCount]}">{{ posTag.title }}</p>
          </div>
      </q-item>
    </q-list>
  </OverlayScrollbarsComponent>
  <div class="row full-width q-px-sm q-pb-sm justify-around q-pt-sm">
    <q-btn color="primary" label="Done" @click="emit('closeButton')" />
  </div>
</div>
</template>

<script setup lang="ts">
import { inject, ref, Ref, ShallowRef, shallowRef, computed, nextTick } from 'vue'
import { VOCABULARY_SERVICE_KEY, PLATFORM_APP_MODE, UI_SETTING_OVERLAY_SCROLLBARS } from '@/services/keys'
import type { VocabularyService } from '@/services/vocabulary/VocabularyService'
/* import { useGlobalStore } from '@/stores/global-store'
import { storeToRefs } from 'pinia'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n' */
import 'overlayscrollbars/overlayscrollbars.css'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { OverlayScrollbarOptions, PosTag } from '@/types'
import remove from 'lodash/remove'
import cloneDeep from 'lodash/cloneDeep'

type EmitTypes = {
  (e: 'okayButton'): void,
  (e: 'closeButton'): void,
}
const emit = defineEmits<EmitTypes>()

const appMode = inject<boolean>(PLATFORM_APP_MODE)
const vocabularyServiceAsync = inject<Promise<VocabularyService>>(VOCABULARY_SERVICE_KEY)
const scrollbarOptions = inject<Ref<OverlayScrollbarOptions>>(UI_SETTING_OVERLAY_SCROLLBARS)
const selectedPosTags = inject<ShallowRef<Array<PosTag>>>('selectedPosTags', shallowRef([]))

if (appMode === undefined) {
  throw new Error('appMode injected var is missing')
}
if (scrollbarOptions === undefined) {
  throw new Error('scrollbarOptions not found')
}
if (vocabularyServiceAsync === undefined) {
  throw new Error('vocabularyServiceAsync not found')
}

const scrollBarOptionsOverride: Ref<OverlayScrollbarOptions> = ref({})
if (scrollbarOptions.value) {
  scrollBarOptionsOverride.value = cloneDeep(scrollbarOptions.value)
  if (scrollBarOptionsOverride.value.scrollbars) {
    scrollBarOptionsOverride.value.scrollbars.visibility = 'visible'
    scrollBarOptionsOverride.value.scrollbars.autoHide = 'never'
  } else {
    scrollBarOptionsOverride.value.scrollbars = { visibility: 'visible', autoHide: 'never' }
  }
}

const posTagSelections: Ref<Array<boolean>> = ref([])
const posTags: ShallowRef<Array<PosTag>> = shallowRef([])
const posTagsTextbook = computed(() => {
  return posTags.value.filter(posTag => posTag.category === 'TEXTBOOK')
})
const posTagsTextbookCount = ref(posTagsTextbook.value.length)
const posTagsJMDICT = computed(() => {
  return posTags.value.filter(posTag => posTag.category === 'JMDICT')
})

vocabularyServiceAsync.then(vocabService => {
  posTagSelections.value = new Array(vocabService.vocabularyDB.posTagData.length).fill(false)
  posTags.value = [...vocabService.vocabularyDB.posTagData]
  posTagsTextbookCount.value = posTagsTextbook.value.length
  nextTick(() => {
    selectedPosTags.value.forEach(selectedPosTag => {
      for (let i = 0; i < posTags.value.length; i++) {
        if (posTags.value[i].id === selectedPosTag.id) {
          posTagSelections.value[i] = true
          break
        }
      }
    })
  })
})

function onSelectionUpdated (posTag: PosTag, index: number) {
  if (typeof posTagSelections.value[index] === 'undefined') throw new Error('posTagSelections[index] does not exist')
  if (typeof posTags.value[index] === 'undefined') throw new Error('posTags[index] does not exist')
  if (posTagSelections.value[index]) {
    const newSelectedPosTag: PosTag = posTags.value[index]
    selectedPosTags.value.push(newSelectedPosTag)
    selectedPosTags.value = [...selectedPosTags.value]
  } else {
    remove(selectedPosTags.value, (selectedPosTag) => {
      return posTags.value[index].id === selectedPosTag.id
    })
    selectedPosTags.value = [...selectedPosTags.value]
  }
}

function onNodeClicked (posTag: PosTag, index: number) {
  if (typeof posTagSelections.value[index] === 'undefined') throw new Error('posTagSelections[index] does not exist')
  if (typeof posTags.value[index] === 'undefined') throw new Error('posTags[index] does not exist')
  posTagSelections.value[index] = !posTagSelections.value[index]
  if (posTagSelections.value[index]) {
    const newSelectedPosTag: PosTag = posTags.value[index]
    selectedPosTags.value.push(newSelectedPosTag)
    selectedPosTags.value = [...selectedPosTags.value]
  } else {
    remove(selectedPosTags.value, (selectedPosTag) => {
      return posTags.value[index].id === selectedPosTag.id
    })
    selectedPosTags.value = [...selectedPosTags.value]
  }
}

</script>
