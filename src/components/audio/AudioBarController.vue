<template>
  <q-card class="audio-player-card mk-bordered-top mk-bordered-left mk-bordered-right" square>
    <div class="slidecontainer full-width">
        <div class="full-width row flex-start q-px-sm cursor-pointer no-wrap" @click="onClickAudioBar" @mousemove="moveJumpMarker" @mouseenter="onMouseEnterAudioBar" @mouseleave="onMouseLeaveAudioBar">
          <div class="full-width no-pointer-events" style="display: grid;" id="audio-slider-container">
            <div class="row flex-center fit grid-unit-cell no-pointer-events no-wrap">
              <div class="bg-grey-6 relative-position row items-center full-width no-pointer-events no-wrap" id="audio-slider">
                <div class="bg-clickable-widget-color full-height" id="audio-slider-trod">&nbsp;</div>
              </div>
            </div>
            <div class="fit row justify-start items-center grid-unit-cell relative-position no-pointer-events no-wrap">
              <!-- <div class="relative-position bg-purple no-pointer-events" id="audio-slider-thumb"></div> -->
            </div>
            <div class="fit row justify-start items-center grid-unit-cell relative-position no-pointer-events no-wrap">
              <div class="relative-position no-pointer-events clickable-widget-color" :class="{'hidden': !showJumpMarker}" id="audio-jumper-thumb"></div>
            </div>
          </div>
        </div>
        <div class="row justify-between center q-px-sm">
          <p class="q-my-none">{{ realCurrentTime ? `${realCurrentTime.toFixed(2).replace('.',':')}s` : `${playRangeTrueMin.toFixed(2).replace('.',':')}s` }}</p>
          <p class="q-my-none" :class="{'clickable-widget-color': showJumpMarker, 'hidden': !showJumpMarker}">{{ `${jumpTimerDisplay}s` }}</p>
          <p class="q-my-none">{{ `${playRangeTrueMax.toFixed(2).replace('.',':')}s`  }}</p>
        </div>
    </div>
    <q-expansion-item v-model="expanded" expand-icon-toggle hide-expand-icon class="expansion-header-no-padding full-width">
      <template v-slot:header>
        <div class="row full-width justify-between items-center no-wrap q-px-sm q-py-xs">
          <div class="row flex-center no-wrap">
            <q-btn flat round dense :icon="repeatOption ? 'repeat_on' : 'repeat'" class="q-mr-sm" color="clickable-widget-color" @click="toggleRepeat"/>
            <q-btn flat dense round icon="file_download" color="clickable-widget-color" :disable="!canDownload"/>
          </div>
          <div class="row flex-center no-wrap">
            <q-btn flat round dense icon="fast_rewind" class="q-mr-sm" color="clickable-widget-color" @click="jumpPlay(-1)"/>
            <q-btn flat round dense :icon="actionButton" class="q-mr-sm" @click="toggleAudioPlay" color="clickable-widget-color"/>
            <q-btn flat round dense icon="stop" :disable="audioState === 'stopped'" class="q-mr-sm" @click="stopPlayback" color="clickable-widget-color"/>
            <q-btn flat round dense icon="fast_forward" class="q-mr-sm" color="clickable-widget-color" @click="jumpPlay(1)"/>
          </div>
          <div class="row flex-center no-wrap">
            <q-btn flat round dense :icon="expanded ? 'expand_less' : 'expand_more'" @click="expanded = !expanded" class="q-mr-sm" color="clickable-widget-color"/>
            <q-btn flat round dense icon="close" color="red" @click="closePlayer"/>
          </div>
        </div>
      </template>
      <div class="column full-width q-px-sm q-pb-md">
        <div class="row full-width justify-start items-center no-wrap q-my-sm">
          <div class="no-wrap row flex-center">
            <p class="text-body1 q-my-none">Playing: {{ audioFileTitle }}</p>
          </div>
        </div>
        <div class="row full-width flex-center no-wrap q-my-s q-px-md">
          <p class="q-my-none no-break-text col-4">Volume</p>
          <q-slider v-model="masterVolume" color="clickable-widget-color" :min="0" :max="100" label class="col-8 q-px-sm"/>
        </div>
        <div class="row full-width flex-center no-wrap q-my-sm q-px-md">
          <p class="q-my-none no-break-text col-4">Play rate</p>
          <q-slider v-model="masterPlayRate" color="clickable-widget-color" :min="0.5" :max="2" :step="0.1" label class="col-8 q-px-sm"/>
        </div>
      </div>
    </q-expansion-item>
  </q-card>
</template>

<script setup lang="ts">
import { ref, nextTick, watch, computed, onUnmounted } from 'vue'
import { Nullable } from '@/types'
import { storeToRefs } from 'pinia'
// import { useGlobalStore } from '@/stores/global-store'
// import { useQuasar } from 'quasar'
import { roundFloat } from '@/helpers/helpers'
import { useAudioStore } from '@/stores/audio_store'
import { AUDIO_PLAYER_JUMP_SIZE } from '@/applicationSettings'
import { useI18n } from 'vue-i18n'

// const globalStore = useGlobalStore()
const audioStore = useAudioStore()
// const { appState } = storeToRefs(globalStore)
const { audioState, audioFileInfo: storedAudioFileInfo, audioBarControllerOpen, repeatOption, masterVolume, masterPlayRate } = storeToRefs(audioStore)
const $i18n = useI18n()
// const $q = useQuasar()
const realCurrentTime = ref(0)
const timeMarkerProgress = ref(0)
const timeJumperPosition = ref(0)
const expanded = ref(false)
const playRangeTrueMin = ref(0)
const playRangeTrueMax = ref(0)
// let audioSliderThumb: Nullable<HTMLElement> = null
let audioJumperThumb: Nullable<HTMLElement> = null
let audioSliderContainer: Nullable<HTMLElement> = null
let audioSliderTrod: Nullable<HTMLElement> = null
const showJumpMarker = ref(false)
let showJumpMarkerTimer: Nullable<ReturnType<typeof setTimeout>> = null
const mouseOnSlider = ref(false)
const canDownload = ref(false)

const actionButton = computed(() => {
  if (audioState.value === 'playing') return 'pause'
  else if (audioState.value === 'stopped' || audioState.value === 'paused' || audioState.value === 'pausing') return 'play_circle'
  else return 'play_circle'
})

const jumpTimerDisplay = computed(() => {
  return showJumpMarker.value ? (playRangeTrueMin.value + timeJumperPosition.value * (playRangeTrueMax.value - playRangeTrueMin.value)).toFixed(2).replace('.', ':') : ''
})

const audioFileTitle = computed(() => {
  if (storedAudioFileInfo.value && storedAudioFileInfo.value.audioFile && storedAudioFileInfo.value.audioFile.name) {
    return storedAudioFileInfo.value.audioFile.name
  }
  return $i18n.t('AudioBarController.error.empty_file_title')
})

const audioStoreStateChange$ = audioStore.audioStateChange$.subscribe({
  next: (newState) => {
    if (newState === 'playing') {
      console.log(`AudioBarController::audioStateChange -> ${newState}: playing`)
      cacheAudioParams()
      audioStore.addAudioTimeWatcher(updateTimeMarker)
    } else if (newState === 'stopped') {
      if (audioBarControllerOpen.value) resetBar()
    }
  },
  error: err => console.error(err)
})

watch(storedAudioFileInfo, () => {
  cacheAudioParams()
})
watch(() => storedAudioFileInfo.value?.playRange.min, () => {
  cacheAudioParams()
})
watch(() => storedAudioFileInfo.value?.playRange.max, () => {
  cacheAudioParams()
})

function toggleAudioPlay () {
  if (audioState.value === 'playing') {
    audioStore.audioActionRequest$.next({ action: 'pause' })
  } else if (audioState.value === 'paused' || audioState.value === 'stopped') {
    cacheAudioParams()
    audioStore.audioActionRequest$.next({ action: 'play' })
  }
}

function stopPlayback () {
  if (audioState.value === 'playing' || audioState.value === 'paused' || audioState.value === 'pausing') {
    audioStore.audioActionRequest$.next({ action: 'stop' })
  }
}

function jumpPlay (direction: number) {
  audioStore.audioActionRequest$.next({ action: 'jumpSeek', jumpSeek: Math.sign(direction) * AUDIO_PLAYER_JUMP_SIZE })
}

function toggleRepeat () {
  repeatOption.value = !repeatOption.value
}

function closePlayer () {
  audioStore.audioActionRequest$.next({ action: 'closePlayer' })
  audioBarControllerOpen.value = false
}

nextTick(() => {
  // audioSliderThumb = document.getElementById('audio-slider-thumb') as HTMLElement
  audioJumperThumb = document.getElementById('audio-jumper-thumb') as HTMLElement
  audioSliderContainer = document.getElementById('audio-slider-container') as HTMLElement
  audioSliderTrod = document.getElementById('audio-slider-trod') as HTMLElement
  // if (!audioSliderThumb) throw new Error('AudioBarController::nextTick() audioSliderThumb is null')
  if (!audioJumperThumb) throw new Error('AudioBarController::nextTick() audioJumperThumb is null')
  if (!audioSliderContainer) throw new Error('AudioBarController::nextTick() audioSliderContainer is null')
  if (!audioSliderTrod) throw new Error('AudioBarController::nextTick() audioSliderTrod is null')
  if (storedAudioFileInfo.value) {
    cacheAudioParams()
  }
})

function cacheAudioParams () {
  if (!storedAudioFileInfo.value) throw new Error('AudioBarController::audioTimeWatcher() storedAudioFileInfo.value is null')
  playRangeTrueMin.value = Math.min(storedAudioFileInfo.value.playRange.min, storedAudioFileInfo.value.playRange.max)
  playRangeTrueMax.value = Math.max(storedAudioFileInfo.value.playRange.min, storedAudioFileInfo.value.playRange.max)
}

// this gets called multiple times a second, so be careful
function updateTimeMarker () {
  // if (!audioSliderThumb) throw new Error('AudioBarController::audioTimeWatcher() audioSliderThumb is null')
  if (!audioSliderTrod) throw new Error('AudioBarController::audioTimeWatcher() audioSliderTrod is null')
  if (!audioStore.getAudioObject) throw new Error('AudioBarController::audioTimeWatcher() storedAudioFileInfo.value is null')

  realCurrentTime.value = audioStore.getAudioObject.currentTime
  timeMarkerProgress.value = roundFloat((realCurrentTime.value - playRangeTrueMin.value) / (playRangeTrueMax.value - playRangeTrueMin.value))
  // audioSliderThumb.style.setProperty('--barProgress', `${100 * timeMarkerProgress.value}%`)
  audioSliderTrod.style.setProperty('--trodWidth', `${100 * timeMarkerProgress.value}%`)
}

function resetBar () {
  /* if (audioSliderThumb) {
    audioSliderThumb.style.setProperty('--barProgress', '0%')
  } */
  if (audioSliderTrod) {
    audioSliderTrod.style.setProperty('--trodWidth', '0%')
  }
  timeMarkerProgress.value = 0
  realCurrentTime.value = 0
}

function onClickAudioBar () {
  const freeSeek = playRangeTrueMin.value + timeJumperPosition.value * (playRangeTrueMax.value - playRangeTrueMin.value)
  audioStore.audioActionRequest$.next({ action: 'freeSeek', freeSeek })
}

function onMouseEnterAudioBar () {
  mouseOnSlider.value = true
  showJumpMarkerTimer = setTimeout(() => {
    if (mouseOnSlider.value) showJumpMarker.value = true
  }, 400)
}

function onMouseLeaveAudioBar () {
  showJumpMarker.value = false
  mouseOnSlider.value = false
  if (showJumpMarkerTimer) {
    clearTimeout(showJumpMarkerTimer)
    showJumpMarkerTimer = null
  }
}

function moveJumpMarker (evnt: MouseEvent) {
  if (!audioJumperThumb) throw new Error('AudioBarController::moveJumpMarker() audioJumperThumb is null')
  if (!audioSliderContainer) throw new Error('AudioBarController::moveJumpMarker() audioSliderContainer is null')

  audioJumperThumb.style.setProperty('--jumpMark', `${(evnt.offsetX).toString()}px`)
  timeJumperPosition.value = Math.min(1, evnt.offsetX / audioSliderContainer.offsetWidth)
}

onUnmounted(() => {
  audioStoreStateChange$.unsubscribe()
})

</script>

<style lang="scss">
.audio-player-card {
  .q-item {
    min-height: auto;
  }
}
</style>

<style scoped lang="scss">
#audio-slider-container {
  height: 24px;
  top: 0;
  left: 0;
}

#audio-slider {
  height: 6px;
  top: 0;
  left: 0;
}

#audio-slider-trod {
  --trodWidth: 0%;
  width: var(--trodWidth);
}

#audio-jumper-thumb {
  --jumpMark: 0px;
  --jumpMarkerWidth: 3px;
  width: var(--jumpMarkerWidth);
  height: 16px;
  top: 0px;
  left: min(calc(100% - var(--jumpMarkerWidth)), max(0%, calc(var(--jumpMark) - 8px)));
}

#audio-slider-thumb {
  --barProgress: 0px;
  --timeMarkerWidth: 10px;
  width: var(--timeMarkerWidth);
  height: 16px;
  top: 0px;
  left: min(max(0%,calc(var(--barProgress) - var(--timeMarkerWidth))), calc(100% - var(--timeMarkerWidth)));
}

.audio-player-card {
  width: 80vw;
  max-width: 700px;
}

/* .slider {
  -webkit-appearance: none;
  width: 100%;
  height: 6px;
  background-color: rgba(255,255,255,0.2);
  outline: none;
  opacity: 0.7;
  -webkit-transition: .2s;
  transition: opacity .2s;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 8px;
  height: 14px;
  background: #2196f3;
  cursor: pointer;
}

.slider::-moz-range-thumb {
  width: 8px;
  height: 14px;
  background: #2196f3;
  cursor: pointer;
} */
</style>
