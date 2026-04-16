<template>
  <p v-if="props.dropdownMode" class="q-mt-sm q-mb-none q-ml-md ui-fisze-1 text-weight-medium">Suggested vocabulary</p>
  <p v-else class="q-mb-sm q-ml-sm ui-fsize-13 q-pt-sm">Suggested vocabulary</p>
  <OverlayScrollbarsComponent :options="scrollbarOptions" class="fixed-parent-height">
    <q-list v-if="vocabSuggestionsData" class="vocab-dropdown-list">
      <template v-for="(suggestion, wordIndex) in vocabSuggestionsData" :key="`dictWords${wordIndex}`">
        <template v-if="!props.dropdownMode || (props.dropdownMode && wordIndex < props.dropdownModeMaxCount)">
          <q-separator v-if="wordIndex > 0" inset/>
          <q-item clickable @click="selectSuggestion(suggestion)">
            <q-item-section >
              <div class="column items-start align-center">
                <div class="row items-center align-start">
                  <div v-if="suggestion.furiganas && suggestion.furiganas.length > 0 && hasSuitableKanjiHead(suggestion)">
                    <p class="q-my-none jp-text jp-fsize-12 ruby-text ruby-fsize-09 q-mr-sm" v-html="tokensToRuby(getSuitableKanjiHead(suggestion))"></p>
                  </div>
                  <div v-else class="jp-text jp-fsize-1">{{ suggestion.head }}</div>
                  <div class="row items-center">
                    <q-chip square v-for="postag in suggestion.postags" :key="`dictWords_post${postag.id}`"
                      color="teal" text-color="white" icon="label" dense>
                      {{ postag.title }}
                    </q-chip>
                  </div>
                </div>

                <div class="row items-center">
                  <template v-for="(gloss, glossIndex) in suggestion.glosses" :key="`dictWords_gloss${glossIndex}`">
                    <p class="q-mr-sm q-my-none ui-fsize-1" v-if="glossIndex < 2"><sup class="gloss-index q-pr-xs">{{ glossIndex + 1}}</sup>{{ gloss.binraw }}</p>
                  </template>
                </div>
              </div>
            </q-item-section>
          </q-item>
        </template>
      </template>
      <q-btn v-if="props.dropdownMode" class="q-ml-md q-mb-sm ui-fsize-1" dense flat color="clickable-widget-color" label="View More" no-caps @click="onMoreClicked"/>
    </q-list>
  </OverlayScrollbarsComponent>
  <div v-if="!props.dropdownMode" class="row q-px-sm q-pb-sm justify-around q-pt-sm">
    <q-btn color="red" label="Cancel" @click="emit('closeButton')" />
  </div>
</template>

<script setup lang="ts">
import { ref, inject, shallowRef, ShallowRef, Ref } from 'vue'
// import { storeToRefs } from 'pinia'
// import { useGlobalStore } from '@/stores/global-store'
import { VOCABULARY_SERVICE_KEY, UI_SETTING_OVERLAY_SCROLLBARS, KEY_VOCAB_SUGGESTIONS } from '@/services/keys'
import { VocabularyService } from '@/services/vocabulary/VocabularyService'
import { minDelayIfNotLoaded, tokensToRuby, getSuitableKanjiHead, hasSuitableKanjiHead } from '@/helpers/helpers'
import { OverlayScrollbarOptions, VocabularySuggestion, Nullable } from '@/types'
import { Subscription, ReplaySubject } from 'rxjs'
// import { useQuasar } from 'quasar'
// import { useI18n } from 'vue-i18n'
import 'overlayscrollbars/overlayscrollbars.css'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import cloneDeep from 'lodash/cloneDeep'

// const globalStore = useGlobalStore()
// const { userSettings } = storeToRefs(globalStore)
// const $i18n = useI18n()
// const $q = useQuasar()

const vocabularyService = inject<VocabularyService>(VOCABULARY_SERVICE_KEY)
const scrollbarOptions = inject<Ref<OverlayScrollbarOptions>>(UI_SETTING_OVERLAY_SCROLLBARS)

if (vocabularyService === undefined) {
  throw new Error('VocabularyService not found')
}
if (scrollbarOptions === undefined) {
  throw new Error('scrollbarOptions not found')
}

const vocabSuggestionsData = inject<ShallowRef<Array<VocabularySuggestion>>>(KEY_VOCAB_SUGGESTIONS, shallowRef([]))
let initLoadingStatusSub: Nullable<Subscription> = null
const initLoading = ref(false)

interface Props {
  initLoadingSub?: ReplaySubject<boolean>
  dropdownMode?: boolean
  dropdownModeMaxCount?: number
}
const props = withDefaults(defineProps<Props>(), {
  dropdownMode: false,
  dropdownModeMaxCount: 4
})

type EmitTypes = {
  (event: 'onSuggestionSelected', suggestion: VocabularySuggestion): void,
  (event: 'onFuriganaSelected'): void,
  (event: 'onMoreClicked'): void,
  (e: 'closeButton'): void,
}
const emit = defineEmits<EmitTypes>()

if (props.initLoadingSub) {
  initLoadingStatusSub = minDelayIfNotLoaded(props.initLoadingSub).subscribe({
    next: (val: boolean) => {
      console.log(val)
      initLoading.value = val
    },
    error: () => {
      initLoading.value = false
      initLoadingStatusSub?.unsubscribe()
    },
    complete: () => {
      initLoading.value = false
      initLoadingStatusSub?.unsubscribe()
    }
  })
} else {
  // load suggestions data
}

/* function getVocabularySuggestions () {
  if (!vocabularyService) throw new Error('vocabularyService is null')
  const vocabSuggestionsRequest: VocabularySuggestionsRequest = {
    query_params: { page_size: 5, page: 0, order: 'asc', search_mode: 'starts_with' },
    jpText: japaneseWords[0].value,
    furiganaType: 'hiragana'
  }
  checkingVocab.value = true
  vocabularyService.getVocabularySuggestions(vocabSuggestionsRequest).then((suggestionsResponse) => {
    if (suggestionsResponse.suggestions.length > 0) {
      vocabSuggestions.value = suggestionsResponse
      vocabSuggestionsDropdown.value = true
    }
  }).catch(err => console.error(err)).finally(() => {
    checkingVocab.value = false
  })
} */

function selectSuggestion (suggestion: VocabularySuggestion) {
  emit('onSuggestionSelected', suggestion)
}

function onMoreClicked () {
  if (props.dropdownMode) {
    emit('onMoreClicked')
  } else {
    // TODO
  }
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

</script>

<style scoped>
input {
  text-align: center;
}
.vocab-dropdown-list {
  width: auto;
  max-width: 600px;
}
.gloss-index {
  color: red;
}
.fixed-parent-height {
  max-height: calc(70vh);
}
</style>
