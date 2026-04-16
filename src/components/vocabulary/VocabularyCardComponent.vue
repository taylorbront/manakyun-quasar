<template>
  <q-card flat square class="column no-wrap fit q-pa-sm bg-vocab-card" :class="{'q-pa-sm': $q.screen.lt.md}">
      <div class="column justify-start" style="flex-grow: 1;">
        <div class="row justify-between items-start no-wrap">
          <div class="row justify-start items-center">
            <div class="row justify-start items-center q-mr-md">
              <p class="q-my-none jp-text jp-fsize-16 ruby-text ruby-fsize-10"><span v-html="tokensToRuby(vocabulary.head.token_stream)"></span></p>
              <span v-if="vocabulary.audio_file_local_ids && vocabulary.audio_file_local_ids.length > 0" @mouseenter="mouseEnterAudioButton$.next(true)">
                <q-btn size="0.7rem" padding="xs" round :color="audioBtnValue ? 'red' : 'green-7'" :icon="audioBtnValue ? 'stop' : 'play_arrow'" class="q-mx-sm" @click="audioButtonClicked()">
                  <q-tooltip :delay="TOOLTIP_DELAY_LONGER" class="text-body2 bg-grey-9" anchor="bottom right" self="top middle">
                    <q-skeleton v-if="toolTipLoading" type="rect" width="220px" height="100px"/>
                    <div v-else>
                      <p v-for="(audioItem, audioTooltipIndex) in audioToolTip" :key="`audiotoolTip_${vocabulary.local_id}_${audioTooltipIndex}`" class="text-body1 q-my-sm">
                        {{ audioItem.title }}
                      </p>
                    </div>
                  </q-tooltip>
                </q-btn>
              </span>
            </div>
            <div v-if="vocabulary.variants && vocabulary.variants.length > 0" class="row items-center squarebrackets2 q-px-sm">
              <p class="q-my-none jp-text jp-fsize-13 ruby-text ruby-fsize-1">
                <span class="ui-fsize-11 q-mr-sm">Also:</span>
                <template v-for="(variant, varIndex) in vocabulary.variants" :key="`variant_${varIndex}`">
                  <span v-html="tokensToRuby(variant.token_stream)"></span>
                  {{ varIndex >= 0 && varIndex < vocabulary.variants.length - 1 ? "、 " : "" }}
                </template>
              </p>
            </div>
          </div>
          <q-btn flat round color="clickable-widget-color" icon="edit" class="" @click="openEditVocabForm(vocabulary)"/>
        </div>

        <div v-if="vocabulary.translations" class="row justify-start">
          <p v-for="(translation, index) in vocabulary.translations" :key="`translations_${index}`" class="text-body1 ui-fsize-11 q-my-none" :class="{'q-pr-sm': index < vocabulary.translations.length}">
            <span >
              {{ index > 0 ? " " : "" }}<sup class="sentence_index q-pr-sm">{{index+1}}</sup>{{ translation }}
            </span>
          </p>
        </div>
        <div class="row items-center">
          <q-chip v-for="liebiao in vocabulary.liebiaos" :key="liebiao.local_id" dense
            color="chip-list" icon="ballot" class="q-mt-sm q-px-sm q-py-xs ui-fsize-08" text-color="white">
            <template v-for="(liebiaoTitle, index) in liebiao.title_path" v-bind:key="`titles${index}`">
              {{ liebiaoTitle }} <q-icon class="" size="1.5em" v-if="index < liebiao.title_path.length - 1"  name="chevron_right"/>
            </template>
          </q-chip>
          <q-chip v-for="postag in vocabulary.postags" :key="postag.id" dense
            color="chip-postag" icon="label" class="q-mt-sm q-px-sm q-py-xs ui-fsize-08" text-color="white">
            {{ postag.title }}
          </q-chip>
          <q-chip v-for="tag in vocabulary.tags" :key="tag.local_id" dense
            color="chip-tag" icon="sell" class="q-mt-sm q-px-sm q-py-xs ui-fsize-08" text-color="white">
            {{ tag.title }}
          </q-chip>
          <q-chip dense color="blue-grey-9" icon="school" class="q-mt-sm q-px-sm q-py-xs ui-fsize-08" text-color="white">{{ vocabulary.status }}</q-chip>
        </div>
        <div v-if="vocabulary.examples && vocabulary.examples.length > 0" class="">
          <template v-for="(vocabExample, exIndex) in vocabulary.examples" v-bind:key="`example_${exIndex}`">
            <div v-if="exIndex === 0 || exampleExpansion" class="column justify-start items-start q-mt-sm">
              <div class="jp-text jp-fsize-13 ruby-text ruby-fsize-09" v-html="tokensToRuby(vocabulary.examples[exIndex].token_stream)"></div>
              <p class="q-my-none text-body1">{{ vocabulary.examples[exIndex].translation }}</p>
            </div>
          </template>
          <q-btn v-if="!exampleExpansion && vocabulary.examples.length > 1" @click="exampleExpansion = true" color="clickable-widget-color" no-caps dense size="1.2em" flat :label="`+${vocabulary.examples.length - 1} more examples`" />
        </div>
        <div v-if="vocabulary.note && vocabulary.note.length > 0" class="row justify-start items-start q-mt-md no-wrap">
          <q-icon name="text_snippet" color="primary" size="1.6rem" class="q-mr-xs"/>
          <p class="q-my-none q-ml-sm text-body1" style="white-space: pre-wrap;">{{ vocabulary.note }}</p>
        </div>
      </div>
      <div class="row items-center justify-between" style="flex-shrink: 1;">
        <div class="row items-center justify-start">
          <p class="q-my-none" style="font-size: 1.2em;">Added: {{ vocabulary.created_at.substring(0,10) }}</p>
        </div>
        <div class="row items-center justify-end">
          <q-btn v-if="!vocabulary.synced" flat round color="grey-6" icon="cloud_upload" class="q-mx-xs" />
          <q-btn flat round color="clickable-widget-color" icon="content_copy" size="0.8rem" class="q-mx-xs" @click="openEditVocabForm(vocabulary)"/>
          <q-btn flat round color="red-5" icon="delete" class="q-ml-xs" @click="emitOnDeleteVocab(vocabulary)"/>
        </div>
      </div>
  </q-card>
</template>

<script setup lang="ts">
import { inject, ref, Ref, onBeforeUnmount } from 'vue'
import { VOCABULARY_SERVICE_KEY } from '@/services/keys'
import type { VocabularyService } from '@/services/vocabulary/VocabularyService'
import { Vocabulary, Nullable } from '@/types'
import { tokensToRuby, minDelayIfNotLoaded } from '@/helpers/helpers'
import { Subscription, ReplaySubject } from 'rxjs'
import { useQuasar, QBtn } from 'quasar'
import { storeToRefs } from 'pinia'
import { TOOLTIP_DELAY_LONGER } from '@/applicationSettings'
import { useAudioStore } from '@/stores/audio_store'

interface Props {
  vocabulary: Vocabulary
}
const props = defineProps<Props>()

const vocabularyServiceAsync = inject<Promise<VocabularyService>>(VOCABULARY_SERVICE_KEY)

type EmitTypes = {
  (e: 'onEditVocabForm', vocab: Vocabulary): void,
  (e: 'onDeleteVocab', vocab: Vocabulary): void,
}
const emit = defineEmits<EmitTypes>()

const $q = useQuasar()
const audioStore = useAudioStore()
const { audioState, vocabLocalID } = storeToRefs(audioStore)
const mouseEnterAudioButton$: ReplaySubject<boolean> = new ReplaySubject<boolean>(1)
const toolTipLoading = ref(false)
const audioBtnValue = ref(false)
const exampleExpansion = ref(false)
const audioToolTip: Ref<Array<{title:string}>> = ref([])
let mouseEnterSub: Nullable<Subscription> = null
let audioEventsListener: Nullable<Subscription> = null

function openEditVocabForm (vocab: Vocabulary): void {
  emit('onEditVocabForm', vocab)
}

function emitOnDeleteVocab (vocab: Vocabulary): void {
  emit('onDeleteVocab', vocab)
}

if (props.vocabulary.audio_file_local_ids && props.vocabulary.audio_file_local_ids.length > 0) {
  mouseEnterSub = mouseEnterAudioButton$.subscribe({
    next: () => {
      toolTipLoading.value = false
      if (!vocabularyServiceAsync) throw new Error('vocabularyServiceAsync is empty')
      vocabularyServiceAsync.then((vocabularyService) => {
        const toolTipFetchLoader$ = new ReplaySubject<boolean>(1)
        toolTipFetchLoader$.next(false)

        vocabularyService.getAudioTitlesFromVocabulary(props.vocabulary.local_id).then((audioTooltips) => {
          audioToolTip.value = audioTooltips
          toolTipFetchLoader$.next(true)
        }).catch(err => console.error(err))

        const disSub = minDelayIfNotLoaded(toolTipFetchLoader$).subscribe({
          next: (toolTipLoadingVal) => {
            toolTipLoading.value = toolTipLoadingVal
          },
          complete: () => {
            disSub.unsubscribe()
            toolTipFetchLoader$.unsubscribe()
          },
          error: (err) => {
            console.error(err)
            disSub.unsubscribe()
            toolTipFetchLoader$.unsubscribe()
          }
        })
      }).catch(err => console.error(err))
    }
  })
}

function audioButtonClicked () {
  audioStore.audioActionRequest$.next({
    action: audioBtnValue.value ? 'stop' : 'play',
    vocabLocalID: props.vocabulary.local_id,
    openAudioBarController: !audioBtnValue.value
  })
  if (audioEventsListener === null) {
    audioEventsListener = audioStore.audioStateChange$.subscribe({
      next: () => {
        if (audioState.value === 'playing' && vocabLocalID.value === props.vocabulary.local_id) {
          audioBtnValue.value = true
        } else if (audioState.value === 'stopped' && vocabLocalID.value === props.vocabulary.local_id) {
          audioBtnValue.value = false
        }
      }
    })
  }
}

onBeforeUnmount(() => {
  if (mouseEnterSub) mouseEnterSub.unsubscribe()
  if (audioEventsListener) audioEventsListener.unsubscribe()
})

</script>

<style>
.squarebrackets2 {
  /* https://stackoverflow.com/questions/13651022/square-brackets-with-css */
  background-image: linear-gradient(#666, #666),
                    linear-gradient(#666, #666),
                    linear-gradient(#666, #666),
                    linear-gradient(#666, #666);

  background-repeat: no-repeat;
  background-size: 8px 2px;
  background-position: top left, top right, bottom left, bottom right;
  border: solid #666;
  border-width: 0 2px;
}
</style>
