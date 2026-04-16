<template>
  <q-expansion-item v-model="expanded" expand-icon-toggle expand-icon-class="clickable-widget-color"
      class="full-width expansion-header-no-padding text-color-reset" group="somegroup">
    <template v-slot:header>
      <div class="row full-width justify-between no-wrap q-pl-md">
        <div class="row justify-start items-center no-wrap">
          <p class="q-my-none text-color-reset fit-text audio-file-title">
            {{ audioFileInfo.audioFile?.name ?? $i18n.t('AudioFileSettings.errors.missing_name') }}
            <q-btn :icon="(audioState === 'playing' || audioState === 'paused' ) && isCurrentFileAlsoInStore ?
              'stop_circle' : 'play_circle_outline'" color="clickable-widget-color"
              flat round dense size="0.9em" @click="toggleAudioFilePlay(audioFileInfo)">
            </q-btn>
          </p>
        </div>
      </div>
    </template>
    <div class="column flex-center no-wrap q-px-md" style="overflow-x: hidden;">

        <div class="row full-width justify-between items-center no-wrap">
          <div class="row justify-start items-center">
            <q-btn icon="arrow_upward" color="clickable-widget-color" :disabled="props.fileIndex === 0" flat dense  @click="emit('moveFilePosition', props.fileIndex, props.fileIndex - 1)"/>
            <q-btn icon="arrow_downward" color="clickable-widget-color" :disabled="props.fileIndex >= audioFiles.length - 1" flat dense @click="emit('moveFilePosition', props.fileIndex, props.fileIndex + 1)"/>
          </div>
          <div class="row justify-end items-center">
            <q-btn flat dense :disabled="disableControls || !resetButtonEnabled" icon="refresh" class="q-ml-sm" color="clickable-widget-color" />
            <q-btn flat dense round icon="edit" class="q-ml-sm" color="clickable-widget-color"/> <!-- TODO edit audio file name -->
            <q-btn flat dense icon="file_download" class="q-ml-sm" color="clickable-widget-color"/>
            <q-btn flat dense icon="delete" color="red" class="q-ml-sm" @click="emit('deleteFile', props.fileIndex)"/>
          </div>
        </div>

        <div class="column full-width flex-center no-wrap q-px-sm" style="overflow-x: hidden;">
          <div class="column flex-center full-width q-mb-xs">
            <q-tooltip v-if="disableControls" :delay="TOOLTIP_DELAY" class="text-body2 bg-primary" anchor="center middle" self="center middle">
              <div style="max-width: 400px;">
              {{ $i18n.t('AudioFileSettings.tooltip.setting_disabled') }}
              </div>
            </q-tooltip>
            <p class="q-my-sm full-width align-left">Speed multiplier</p>
            <q-slider v-model="audioFileInfo.speedMultiplier" :disable="disableControls" color="clickable-widget-color" :min="0.5" :max="2" :step="0.1" snap label style="max-width: 100%;"/>
          </div>

          <div class="column flex-center full-width q-mb-xs">
            <q-tooltip v-if="disableControls" :delay="TOOLTIP_DELAY" class="text-body2 bg-primary" anchor="center middle" self="center middle">
              <div style="max-width: 400px;">
              {{ $i18n.t('AudioFileSettings.tooltip.setting_disabled') }}
              </div>
            </q-tooltip>
            <p class="q-my-sm full-width align-left">Volume multiplier</p>
            <q-slider v-model="audioFileInfo.volumeMultipler" :disable="disableControls" color="clickable-widget-color" :min="0" :max="1" :step="0.05" snap label style="max-width: 100%;"/>
          </div>

          <div class="column flex-center full-width q-mb-xs">
            <q-tooltip v-if="disableControls" :delay="TOOLTIP_DELAY" class="text-body2 bg-primary" anchor="center middle" self="center middle">
              <div style="max-width: 400px;">
              {{ $i18n.t('AudioFileSettings.tooltip.setting_disabled') }}
              </div>
            </q-tooltip>
            <p class="q-my-sm full-width align-left">Play range</p>
            <div ref="parentElm" class="row flex-center full-width" :style="{display: 'grid', height: `${waveFormCanvasHeight}px`}">
              <canvas ref="canvasElmBackground" class="grid-unit-cell" :height="`${waveFormCanvasHeight}px`"></canvas>
              <canvas ref="canvasElm" class="grid-unit-cell" style="" :height="`${waveFormCanvasHeight}px`"></canvas>
<!--               <div id="progress-bar-container" class="grid-unit-cell fit">
                <div id="progress-bar" class="relative-position full-height">&nbsp;</div>
              </div> -->
              <div class="grid-unit-cell row items-center fit">
                <q-range v-model="audioFileInfo.playRange" :disable="disableControls" label-always :min="0" :max="parseFloat((audioFileInfo.duration).toFixed(2))" :step="parseFloat((audioFileInfo.duration/100).toFixed(2))" label style="max-width: 100%;"
                    @update:model-value="playRangeChanged()" :left-label-value="`${audioFileInfo.playRange.min}s`" :right-label-value="`${audioFileInfo.playRange.max}s`"
                    color="clickable-widget-color" />
              </div>
            </div>
          </div>

          <div class="column flex-center full-width q-mb-xs">
            <q-tooltip v-if="disableControls" :delay="TOOLTIP_DELAY" class="text-body2 bg-primary" anchor="center middle" self="center middle">
              <div style="max-width: 400px;">
              {{ $i18n.t('AudioFileSettings.tooltip.setting_disabled') }}
              </div>
            </q-tooltip>
            <div class="q-my-sm row full-width items-center justify-start">
              <p class="q-my-none q-mr-md">Enabled</p>
              <q-toggle v-model="audioFileInfo.enabled" :disable="disableControls" left-label color="clickable-widget-color"/>
            </div>
          </div>

          <q-input v-model="audioFileInfo.note" :disable="disableControls" class="full-width q-mb-md" dense outlined placeholder="Add meta info for file...">
            <template v-slot:prepend>
              <q-icon name="data_array"/>
            </template>
          </q-input>
        </div>

    </div>
  </q-expansion-item>
</template>

<script setup lang="ts">
import { watch, ref, nextTick, inject, Ref, computed } from 'vue'
import { Nullable, AudioFileInfo } from '@/types'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useGlobalStore } from '@/stores/global-store'
import { useAudioStore } from '@/stores/audio_store'
import { roundFloat } from '@/helpers/helpers'
import { TOOLTIP_DELAY } from '@/applicationSettings'

// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D
// https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Visualizations_with_Web_Audio_API
// https://stackoverflow.com/questions/52263471/how-to-create-a-mediastream-from-a-uploaded-audio-file-or-a-audio-file-url-using

interface Props {
  fileIndex: number
}
const props = defineProps<Props>()

type EmitTypes = {
  (event: 'moveFilePosition', fileIndex: number, newFileIndex: number): void
  (event: 'deleteFile', fileIndex: number): void
}
const emit = defineEmits<EmitTypes>()

const audioFiles = inject<Ref<Array<AudioFileInfo>>>('audioFiles', ref([]))
const audioFileInfo: Ref<AudioFileInfo> = ref(audioFiles.value[props.fileIndex])

const globalStore = useGlobalStore()
const $i18n = useI18n()
const audioStore = useAudioStore()
const { appState } = storeToRefs(globalStore)
const { audioState, audioFileInfo: loadedAudioFile, audioBarControllerOpen } = storeToRefs(audioStore)
const $q = useQuasar()
const canvasElmBackground = ref<Nullable<InstanceType<typeof HTMLCanvasElement>>>(null)
const canvasElm = ref<Nullable<InstanceType<typeof HTMLCanvasElement>>>(null)
const parentElm = ref<Nullable<InstanceType<typeof HTMLElement>>>(null)
const waveformCanvasPoints: {up: Array<number>, down: Array<number>} = { up: [], down: [] }
let progressBarContainer: Nullable<HTMLElement> = null
let progressBar: Nullable<HTMLElement> = null
let positivePCMs: Array<number> = [] // temporary
let negativePCMs: Array<number> = [] // temporary
let halfHeight = 0
const scaleTarget = 0.96 // the graph is scaled so the highest PCM point has this value
const playbackWatcher: Nullable<ReturnType<typeof setTimeout>> = null
let forceRePaint = true
let lastMaxPoint = 0
let lastMinPoint = 0
const lastProgressBar = 0
const waveFormCanvasHeight = 140
const expanded = ref(false)

const isCurrentFileAlsoInStore = computed(() => {
  if (!loadedAudioFile.value) return false
  return loadedAudioFile && loadedAudioFile.value.audioFileID === audioFileInfo.value.audioFileID
})

const disableControls = computed(() => {
  return isCurrentFileAlsoInStore.value && (audioState.value === 'playing' || audioState.value === 'pausing' || audioState.value === 'paused')
})

const resetButtonEnabled = computed(() => {
  if (!audioFileInfo.value) return false
  if (audioFileInfo.value.speedMultiplier !== 1) return true
  if (audioFileInfo.value.volumeMultipler !== 1) return true
  if (audioFileInfo.value.playRange.min > 0) return true
  if (audioFileInfo.value.duration > 0 && audioFileInfo.value.playRange.max < audioFileInfo.value.duration) return true
  return false
})

nextTick(() => {
  progressBarContainer = document.getElementById('progress-bar-container')
  progressBar = document.getElementById('progress-bar')
})

watch(() => audioFileInfo.value.speedMultiplier, () => {
  if (loadedAudioFile.value && loadedAudioFile.value.audioFileID === audioFileInfo.value.audioFileID) {
    loadedAudioFile.value.speedMultiplier = audioFileInfo.value.speedMultiplier
  }
})

watch(() => audioFileInfo.value.volumeMultipler, () => {
  if (loadedAudioFile.value && loadedAudioFile.value.audioFileID === audioFileInfo.value.audioFileID) {
    loadedAudioFile.value.volumeMultipler = audioFileInfo.value.volumeMultipler
  }
})

watch(() => audioFileInfo.value.playRange.min, () => {
  if (expanded.value) {
    forceRePaint = true
    audioDataLoading.then(() => {
      processAudio().then(() => requestAnimationFrame(paintCanvas))
    })
  }
  if (loadedAudioFile.value && loadedAudioFile.value.audioFileID === audioFileInfo.value.audioFileID) {
    loadedAudioFile.value.playRange.min = audioFileInfo.value.playRange.min
    loadedAudioFile.value.playRange.max = audioFileInfo.value.playRange.max
  }
})

watch(() => audioFileInfo.value.playRange.max, () => {
  if (expanded.value) {
    forceRePaint = true
    audioDataLoading.then(() => {
      processAudio().then(() => requestAnimationFrame(paintCanvas))
    })
  }
  if (loadedAudioFile.value && loadedAudioFile.value.audioFileID === audioFileInfo.value.audioFileID) {
    loadedAudioFile.value.playRange.min = audioFileInfo.value.playRange.min
    loadedAudioFile.value.playRange.max = audioFileInfo.value.playRange.max
  }
})

watch(expanded, () => {
  nextTick(() => {
    if (expanded.value) {
      forceRePaint = true
      if (!parentElm.value) throw new Error('parentElm not found')
      if (!canvasElm.value) throw new Error('canvasElm not found')
      if (!canvasElmBackground.value) throw new Error('canvasElmBackground not found')
      canvasElmBackground.value.width = parentElm.value.offsetWidth
      canvasElmBackground.value.height = waveFormCanvasHeight
      canvasElm.value.width = parentElm.value.offsetWidth
      canvasElm.value.height = waveFormCanvasHeight
      audioDataLoading.then(() => {
        processAudio().then(() => requestAnimationFrame(paintCanvas))
      })
    }
  })
})

const audioDataLoading: Promise<boolean> = new Promise<boolean>((resolve, reject) => {
  nextTick(() => {
    if (canvasElm.value && parentElm.value) {
      if (!audioFileInfo.value.audioFile) throw new Error('audioFileInfo.value.audioFile missing')
      const audioFileObject = new Audio(URL.createObjectURL(audioFileInfo.value.audioFile))
      audioFileObject.addEventListener('loadedmetadata', () => {
        if (!audioFileInfo.value.audioFile) throw new Error('audioFileInfo.value.audioFile missing')
        audioFileInfo.value.duration = audioFileObject.duration
        audioFileInfo.value.playRange.max = parseFloat((audioFileObject.duration).toFixed(2))
        audioFileInfo.value.audioFile.arrayBuffer().then((dataBuffer) => {
          window.audioCtx.decodeAudioData(dataBuffer).then((audioBuf) => {
            if (!canvasElm.value || !parentElm.value) throw new Error('canvasElm or parentElm not found')
            if (audioBuf.numberOfChannels === 2) {
              const audioBufferChannel1 = audioBuf.getChannelData(0)
              const audioBufferChannel2 = audioBuf.getChannelData(1)
              for (let i = 0; i < Math.max(audioBufferChannel1.length, audioBufferChannel2.length); i++) {
                positivePCMs[i] = Math.max(0, Math.max(audioBufferChannel1[i], audioBufferChannel2[i]))
                negativePCMs[i] = Math.min(0, Math.min(audioBufferChannel1[i], audioBufferChannel2[i]))
              }
              resolve(true)
            } else if (audioBuf.numberOfChannels === 1) {
              const audioBufferData = audioBuf.getChannelData(0)
              for (let i = 0; audioBufferData.length; i++) {
                positivePCMs[i] = Math.max(0, audioBufferData[i])
                negativePCMs[i] = Math.min(0, audioBufferData[i])
              }
              resolve(true)
            } else {
              reject(new Error('no channels found in audio file'))
            }
          })
        })
      }, { once: true })
    } else {
      reject(new Error('canvasElm or parentElm is missing'))
    }
  })
})

// this needs to be called after canvas is loaded
const processAudio: () => Promise<boolean> = () => {
  if (waveformCanvasPoints.up.length > 0) return Promise.resolve(true)
  console.log('processAudio...')
  return new Promise<boolean>((resolve, reject) => {
    if (!canvasElm.value || !parentElm.value) return reject(Error('canvasElm or parentElm not found'))

    const bufferLength = positivePCMs.length
    halfHeight = Math.floor(canvasElm.value.height / 2)
    const samplesPerPixel = Math.floor(bufferLength / canvasElm.value.width)
    let maxPosPCM = 0
    let maxNegPCM = 0
    let reScaleFactor = 1

    for (let x = 0; x < canvasElm.value.width; x++) {
      let positiveAverage = 0
      let negativeAverage = 0
      let positiveCount = 0
      let negativeCount = 0
      for (let i = 0; i < samplesPerPixel; i++) {
        positiveAverage += positivePCMs[x * samplesPerPixel + i]
        negativeAverage += negativePCMs[x * samplesPerPixel + i]
        if (positivePCMs[x * samplesPerPixel + i] > 0) positiveCount++
        if (negativePCMs[x * samplesPerPixel + i] < 0) negativeCount++
      }
      if (positiveCount > 0) positiveAverage /= positiveCount
      if (negativeCount > 0) negativeAverage /= negativeCount
      waveformCanvasPoints.up[x] = positiveAverage
      waveformCanvasPoints.down[x] = negativeAverage
      if (positiveAverage > maxPosPCM) maxPosPCM = positiveAverage
      if (negativeAverage < maxNegPCM) maxNegPCM = negativeAverage
    }
    positivePCMs = []
    negativePCMs = []

    const maxPCM = Math.max(maxPosPCM, Math.abs(maxNegPCM))
    reScaleFactor = scaleTarget / maxPCM

    for (let z = 0; z < canvasElm.value.width; z++) {
      waveformCanvasPoints.up[z] = halfHeight - (waveformCanvasPoints.up[z] * halfHeight * reScaleFactor)
      waveformCanvasPoints.down[z] = halfHeight + Math.abs(waveformCanvasPoints.down[z] * halfHeight * reScaleFactor) // negative number
    }

    resolve(true)
  })
}

function playRangeChanged () {
  console.log('playRangeChanged')
}

function onAudioFilePlay () {
  console.log('onAudioFilePlay')
}

function onAudioFileStop () {
  console.log('onAudioFileStop')
}

function onAudioFilePause () {
  console.log('onAudioFilePause')
}

function paintCanvas () {
  const currentMinPoint = roundFloat(audioFileInfo.value.playRange.min)
  const currentMaxPoint = roundFloat(audioFileInfo.value.playRange.max)

  // first condition is checking for first paint
  if (forceRePaint === true || currentMinPoint !== lastMinPoint || currentMaxPoint !== lastMaxPoint) {
    if (!canvasElmBackground.value) throw new Error('canvasElmBackground not found')
    const canvasBackgroundCtx = canvasElmBackground.value.getContext('2d')
    if (!canvasBackgroundCtx) throw new Error('canvasBackgroundCtx context not found')

    const minCanvasPoint = Math.floor(canvasElmBackground.value.width * Math.min(roundFloat(audioFileInfo.value.playRange.min), roundFloat(audioFileInfo.value.playRange.max)) / audioFileInfo.value.duration)
    const maxCanvasPoint = Math.ceil(canvasElmBackground.value.width * Math.max(roundFloat(audioFileInfo.value.playRange.min), roundFloat(audioFileInfo.value.playRange.max)) / audioFileInfo.value.duration)

    lastMinPoint = currentMinPoint
    lastMaxPoint = currentMaxPoint

    if (!canvasElm.value) throw new Error('canvasElm not found')
    const canvasCtx = canvasElm.value.getContext('2d')
    if (!canvasCtx) throw new Error('canvasCtx context not found')

    // clear canvases
    canvasCtx.clearRect(0, 0, canvasElm.value.width, canvasElm.value.height)
    canvasBackgroundCtx.clearRect(0, 0, canvasElmBackground.value.width, canvasElmBackground.value.height)

    // background canvas
    canvasBackgroundCtx.fillStyle = $q.dark.isActive ? 'rgba(255, 255, 255, 0.07)' : 'rgba(0, 0, 0, 0.1)'
    canvasBackgroundCtx.fillRect(0, 0, minCanvasPoint, canvasElmBackground.value.height) // Draw a filled blue rectangle
    canvasBackgroundCtx.fillRect(maxCanvasPoint, 0, canvasElmBackground.value.width, canvasElmBackground.value.height) // Draw a filled blue rectangle

    // canvas
    canvasCtx.lineWidth = 1
    canvasCtx.strokeStyle = 'rgb(158 158 158)'
    canvasCtx.beginPath()
    for (let k = 0; k < minCanvasPoint; k++) {
      canvasCtx.moveTo(k, waveformCanvasPoints.down[k])
      canvasCtx.lineTo(k, waveformCanvasPoints.up[k])
    }
    canvasCtx.stroke()

    canvasCtx.strokeStyle = $q.dark.isActive ? 'rgb(33 150 243)' : 'rgb(21 101 192)'
    canvasCtx.beginPath()
    for (let x = minCanvasPoint; x < maxCanvasPoint; x++) {
      canvasCtx.moveTo(x, waveformCanvasPoints.down[x])
      canvasCtx.lineTo(x, waveformCanvasPoints.up[x])
    }
    canvasCtx.stroke()

    canvasCtx.strokeStyle = 'rgb(158 158 158)'
    canvasCtx.beginPath()
    for (let j = maxCanvasPoint; j < waveformCanvasPoints.down.length; j++) {
      canvasCtx.moveTo(j, waveformCanvasPoints.down[j])
      canvasCtx.lineTo(j, waveformCanvasPoints.up[j])
    }
    canvasCtx.stroke()

    forceRePaint = false
  }
}

function toggleAudioFilePlay (audioFile: AudioFileInfo) {
  if (loadedAudioFile.value && loadedAudioFile.value.audioFileID === audioFile.audioFileID) {
    // the button controls the audio file stored in audio_store
    if (audioState.value === 'stopped') {
      setTimeout(() => {
        audioStore.audioActionRequest$.next({
          action: 'play',
          openAudioBarController: true,
          audioFileInfo: {
            audioFile: audioFile.audioFile,
            audioFileName: audioFile.audioFileName,
            audioFileID: audioFile.audioFileID,
            speedMultiplier: audioFile.speedMultiplier,
            volumeMultipler: audioFile.volumeMultipler,
            enabled: audioFile.enabled,
            duration: audioFile.duration,
            pauseTime: audioFile.pauseTime,
            playRange: audioFile.playRange,
            note: audioFile.note,
            order: audioFile.order
          }
        })
      }, 100)
    } else if (audioState.value === 'playing' || audioState.value === 'paused') {
      audioStore.audioActionRequest$.next({
        action: 'stop'
      })
    }
  } else {
    // the button does not correspond to the audio file stored in audio_store, hence we play it
    setTimeout(() => {
      audioStore.audioActionRequest$.next({
        action: 'play',
        openAudioBarController: true,
        audioFileInfo: {
          audioFile: audioFile.audioFile,
          audioFileName: audioFile.audioFileName,
          audioFileID: audioFile.audioFileID,
          speedMultiplier: audioFile.speedMultiplier,
          volumeMultipler: audioFile.volumeMultipler,
          enabled: audioFile.enabled,
          duration: audioFile.duration,
          pauseTime: audioFile.pauseTime,
          playRange: audioFile.playRange,
          note: audioFile.note,
          order: audioFile.order
        }
      })
    }, 100)
  }
}

</script>

<style scoped>
#progress-bar {
  background-color: #4d44b1;
  --barProgress: 0%;
  --barWidth: 4px;
  width: var(--barWidth);
  top: 0;
  left: 0;
  transform: translateX(
    min(
      var(--barProgress),
      calc(100% - var(--barWidth))
    )
  );
}

.audio-file-title {
  font-size: 1.3em;
}
</style>
