<template>
  <q-card class="full-height">
    <div class="mk-help-dialog full-height column justify-start no-wrap">
      <div class="row justify-between items-center">
        <div class="row justify-center items-center q-pl-sm">
          <p class="text-h5 q-my-none">Settings</p>
        </div>
        <q-btn icon="cancel" color="red" round flat @click="globalStore.closeSettingsDialog()" />
        <q-separator class="full-width" />
      </div>
        <OverlayScrollbarsComponent defer :options="scrollbarOptions">
          <div class="column justify-start no-wrap">
            <div class="text-h5 q-my-sm q-ml-sm">New Vocabulary Window</div>
            <div class="column items-start q-my-md q-px-sm">
              <div class="row justify-start items-center">
                <q-checkbox v-model="userSettings.new_vocab_form.alwaysShowMore" />
                <p class="text-h6 q-my-none">Always show more options</p>
              </div>
              <p class="q-my-none q-ml-md">When clicking the "Add New Vocabulary" button, the "New Vocabulary" pop-up will always open with all options displayed</p>
            </div>
            <div class="column items-start q-my-md q-px-sm">
              <div class="row justify-start items-center">
                <q-checkbox v-model="userSettings.new_vocab_form.vocab_suggestions" />
                <p class="text-h6 q-my-none">Suggest vocabulary</p>
              </div>
              <p class="q-my-none q-ml-md">Show vocabulary suggestions when entering new a vocabulary.</p>
            </div>
            <div class="column items-start q-my-md q-px-sm">
              <p class="text-h6 q-my-none">Vocabulary suggestions autofill fields</p>
              <div class="column items-start q-ml-md">
                <p class="q-my-none">The following fields are auto-filled when selecting a vocabulary suggestion:</p>
                <q-checkbox v-model="vocabSuggestionsKanji" label="Japanese" disable />
                <q-checkbox v-model="userSettings.new_vocab_form.suggestions_autofill.reading" label="Reading" />
                <q-checkbox v-model="userSettings.new_vocab_form.suggestions_autofill.variants" label="Variants (up to two)" />
                <q-checkbox v-model="userSettings.new_vocab_form.suggestions_autofill.englishes" label="English translations (up to two)" />
                <q-checkbox v-model="userSettings.new_vocab_form.suggestions_autofill.tags" label="Part-of-Speech tags" />
                <q-checkbox v-model="userSettings.new_vocab_form.suggestions_autofill.examples" label="Examples (up to two)" />
              </div>
            </div>
            <div class="column items-start q-my-md q-px-sm">
              <p class="text-h6 q-my-none">Reading inupt mode</p>
              <div class="q-ml-md">
                <p class="q-my-none">The input mode for the "Reading" field.</p>
                <q-select class="" outlined v-model="readingModeOption" :options="readingModeOptions" style="width: 80%;"/>
                <p class="q-my-none"></p>
              </div>
            </div>
            <div class="column items-start q-mt-md q-mb-lg q-px-sm">
              <div class="row justify-start items-center">
                <q-checkbox v-model="userSettings.new_vocab_form.duplicates_warning" />
                <p class="text-h6 q-my-none">Duplicate vocabulary warning</p>
              </div>
              <p class="q-my-none q-ml-md">Show me a warning icon for possible duplicate vocabulary.</p>
            </div>
          </div>
        </OverlayScrollbarsComponent>
    </div>
  </q-card>
</template>

<script setup lang="ts">
import { ref, inject, watch, Ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useGlobalStore } from '@/stores/global-store'
import { UI_SETTING_OVERLAY_SCROLLBARS } from '@/services/keys'
import { ReadingInputMode, Optionable, OverlayScrollbarOptions } from '@/types'
import 'overlayscrollbars/overlayscrollbars.css'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { useI18n } from 'vue-i18n'

const scrollbarOptions = inject<OverlayScrollbarOptions>(UI_SETTING_OVERLAY_SCROLLBARS)

const globalStore = useGlobalStore()
const $i18n = useI18n()
const { userSettings } = storeToRefs(globalStore)
const vocabSuggestionsKanji = ref(true)

const readingModeOption: Ref<Optionable<ReadingInputMode>> = ref({
  label: $i18n.t(`NewVocabSettingsDialog.settings.readingModes.${[userSettings.value.new_vocab_form.readingMode]}`),
  value: userSettings.value.new_vocab_form.readingMode
})
const readingModeOptions: Array<Optionable<ReadingInputMode>> = [
  {
    label: $i18n.t('NewVocabSettingsDialog.settings.readingModes.simple'),
    value: 'simple'
  },
  {
    label: $i18n.t('NewVocabSettingsDialog.settings.readingModes.furigana'),
    value: 'furigana'
  }
]

watch(readingModeOption, () => {
  console.log(`readingModeOption.value.value: ${readingModeOption.value.value}`)
  userSettings.value.new_vocab_form.readingMode = readingModeOption.value.value
})

</script>

<style lang="scss" scoped>
</style>
