<template>
  <p class="q-ml-sm ui-fsize-13 q-pt-sm q-mb-none">Possible duplicate vocabulary</p>
  <p class="q-ml-sm ui-fsize-09 q-mt-sm q-mb-none">Your current vocabulary may be similar with the following vocabulary. We recommend ensuring each vocabulary is unique.</p>
  <OverlayScrollbarsComponent :options="scrollbarOptions" class="fixed-parent-height q-mt-sm">
    <div class="column flex-center q-px-md">
      <q-card v-for="vocabulary in duplicateVocabsData?.vocabulary_data" v-bind:key="`${vocabulary.local_id}_vocab_dup`" flat square class="column no-wrap fit q-pa-sm bg-vocab-card q-mt-md">
        <p class="q-my-none jp-text jp-fsize-14 ruby-text ruby-fsize-10"><span v-html="tokensToRuby(vocabulary.head.token_stream)"></span></p>
        <div v-if="vocabulary.translations" class="row justify-start">
          <p v-for="(translation, index) in vocabulary.translations" :key="`translations_${index}`" class="text-body1 ui-fsize-11 q-my-none" :class="{'q-pr-sm': index < vocabulary.translations.length}">
            <span >
              {{ index > 0 ? " " : "" }}<sup class="sentence_index q-pr-sm">{{index+1}}</sup>{{ translation }}
            </span>
          </p>
        </div>
        <div class="row items-center justify-start q-mt-sm">
          <p class="q-my-none ui-fsize-1">Created: {{ vocabulary.created_at.substring(0,10) }}</p>
        </div>
      </q-card>
    </div>
  </OverlayScrollbarsComponent>
  <div class="row q-px-sm q-pb-sm justify-around q-pt-sm">
    <q-btn color="red" label="Close" class="ui-fsize-1" @click="emit('closeButton')" />
  </div>
</template>

<script setup lang="ts">
import { inject, shallowRef, ShallowRef, Ref } from 'vue'
import 'overlayscrollbars/overlayscrollbars.css'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { OverlayScrollbarOptions, VocabularyQueryResult, Nullable } from '@/types'
import { UI_SETTING_OVERLAY_SCROLLBARS, KEY_VOCAB_DUPLICATES } from '@/services/keys'
import { tokensToRuby } from '@/helpers/helpers'

const duplicateVocabsData = inject<ShallowRef<Nullable<VocabularyQueryResult>>>(KEY_VOCAB_DUPLICATES, shallowRef(null))
const scrollbarOptions = inject<Ref<OverlayScrollbarOptions>>(UI_SETTING_OVERLAY_SCROLLBARS)

if (scrollbarOptions === undefined) {
  throw new Error('scrollbarOptions not found')
}

type EmitTypes = {
  (e: 'closeButton'): void,
}
const emit = defineEmits<EmitTypes>()

</script>
