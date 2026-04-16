import { defineStore } from 'pinia'
import { ref, Ref, watch, computed } from 'vue'
import { Nullable, AudioFileInfo, AudioActionRequest, AudioAction, AudioState, AudioData } from '@/types'
import { Subject } from 'rxjs'
import { getRandomInt, clamp } from '@/helpers/helpers'
import { VocabularyService } from '@/services/vocabulary/VocabularyService'

export const useAudioStore = defineStore('audio-store', () => {
  const audioBarControllerOpen = ref(false)
  const audioState: Ref<AudioState> = ref('stopped')
  const audioFileInfo: Ref<Nullable<AudioFileInfo>> = ref(null) // currently loaded audio file
  const vocabLocalID: Ref<Nullable<number>> = ref(null) // currently loaded vocabulary
  let vocabAudioFilePlayQueue: Array<number> = [] // ordered local_ids for audio files of vocab
  let audioObject: HTMLAudioElement = new Audio()
  const pendingAction: Ref<AudioAction> = ref('none')
  const audioTimeWatchers: Map<number, () => void> = new Map()
  const AUDIO_TIME_SAMPLE_FREQUENCY = 1 / 40
  const AUDIO_TIME_SAMPLE_BUFFER = 1 / 40
  let samplingTimer: Nullable<ReturnType<typeof setInterval>> = null
  const repeatOption = ref(false)
  const masterVolume = ref(100)
  const masterPlayRate = ref(1)
  let bUpdateLoop = false
  let vocabularyService: Nullable<Promise<VocabularyService>> = null
  const audioFinished = false // ensure audioFinished only gets called once per audiofile

  const audioActionRequest$: Subject<AudioActionRequest> = new Subject()
  const audioStateChange$: Subject<AudioState> = new Subject()

  const playRangeTrueMax = computed(() => {
    if (audioFileInfo.value) {
      return Math.max(audioFileInfo.value.playRange.max, audioFileInfo.value.playRange.min)
    }
    return 0
  })

  const playRangeTrueMin = computed(() => {
    if (audioFileInfo.value) {
      return Math.min(audioFileInfo.value.playRange.max, audioFileInfo.value.playRange.min)
    }
    return 0
  })

  function setVocabularyService (inService: Promise<VocabularyService>) {
    vocabularyService = inService
  }

  function addAudioTimeWatcher (watcher: () => void): number {
    const watcherID = getRandomInt(0, Number.MAX_SAFE_INTEGER / 10)
    audioTimeWatchers.set(watcherID, watcher)
    return watcherID
  }

  function stopUpdateLoop (clearWatchers = true) {
    if (clearWatchers) audioTimeWatchers.clear()
    if (samplingTimer) clearInterval(samplingTimer)
    bUpdateLoop = false
  }

  function beginUpdateLoop () {
    if (bUpdateLoop) return
    samplingTimer = setInterval(() => {
      audioTimeWatchers.forEach(watcher => watcher())
      if (audioObject && audioObject.currentTime >= playRangeTrueMax.value) {
        if (audioState.value !== 'playing' || (audioObject && audioObject.ended)) return
        audioObject.pause()
        onAudioFinished()
      }
    }, AUDIO_TIME_SAMPLE_FREQUENCY)
    bUpdateLoop = true
  }

  function resetUpdateLoop () {
    stopUpdateLoop(false)
    beginUpdateLoop()
  }

  audioActionRequest$.subscribe({
    next: (actionRequest) => {
      if (actionRequest.action === 'play') {
        if (actionRequest.audioFileInfo || audioFileInfo.value || actionRequest.vocabLocalID) playAudioFile(actionRequest)
        else {
          throw new Error('Play request received, but no audio file exsits to play')
        }
      } else if (actionRequest.action === 'freeSeek' || actionRequest.action === 'jumpSeek') {
        playAudioFile(actionRequest)
      } else if (actionRequest.action === 'pause') {
        pauseAudioFile()
      } else if (actionRequest.action === 'stop') {
        stopAudioFile()
      } else if (actionRequest.action === 'closePlayer') {
        stopAudioFile().then(() => {
          audioObject = new Audio()
          audioFileInfo.value = null
        })
      } else if (actionRequest.action === 'stopIfNeeded') {
        if (!actionRequest.vocabLocalID) throw new Error('AudioAction: stopIfNeeded called, but no vocabID provided')
        if (vocabLocalID.value) {
          if (actionRequest.vocabLocalID === vocabLocalID.value) {
            audioActionRequest$.next({ action: 'stop' })
          }
        }
      }
    },
    error: (err) => console.error(err)
  })

  function playAudioFile (playRequest: AudioActionRequest) {
    if (playRequest.vocabLocalID || vocabLocalID.value) {
      if (audioState.value === 'stopped' || (playRequest.vocabLocalID && vocabLocalID.value !== playRequest.vocabLocalID)) {
        if (playRequest.vocabLocalID) vocabLocalID.value = playRequest.vocabLocalID
        stopAudioFile().then(() => {
          if (!vocabularyService) throw new Error('Failed to provide vocabularyService')
          vocabularyService.then((vocabService) => {
            if (!vocabLocalID.value) throw new Error('playRequest.vocabLocalID is missing')
            vocabService.getAudiosIDsFromVocabulary(vocabLocalID.value).then((audioLocalIDs) => {
              if (audioLocalIDs.length <= 0) throw new Error('Vocab queried has no audio files')
              vocabAudioFilePlayQueue = []
              vocabAudioFilePlayQueue = audioLocalIDs
              const firstAudio = vocabAudioFilePlayQueue.shift()
              if (firstAudio) {
                vocabService.getAudio(firstAudio).then(audioData => {
                  audioObject = new Audio(URL.createObjectURL(audioData.audio_blob))
                  setAudioFileInfo(audioData)
                  audioObject.addEventListener('canplay', () => {
                    audioObject.currentTime = playRangeTrueMin.value
                    audioObject.volume = playbackVolume.value / 100
                    audioObject.playbackRate = playbackRate.value
                    beginUpdateLoop()
                    audioObject.addEventListener('ended', onAudioFinished, { once: true })
                    audioObject.play()
                    audioState.value = 'playing'
                  }, { once: true })
                }).catch(err => console.error(err))
              } else throw new Error('vocabAudioFilePlayQueue had an empty element')
            }).catch(err => console.error(err))
          }).catch(err => console.error(err))
        }).catch(err => console.error(err))
      } else { // same vocabID
        if (playRequest.action === 'freeSeek' || playRequest.action === 'jumpSeek') {
          if (playRequest.freeSeek) {
            audioObject.currentTime = clamp(playRequest.freeSeek, playRangeTrueMin.value, playRangeTrueMax.value)
          } else if (playRequest.jumpSeek) {
            const newTime = audioObject.currentTime + playRequest.jumpSeek
            audioObject.currentTime = audioObject.currentTime = clamp(newTime, playRangeTrueMin.value, playRangeTrueMax.value)
          }
        } else if (audioState.value === 'paused' || audioState.value === 'pausing') {
          if (!audioFileInfo.value) throw new Error('audioFileInfo is null 324')
          audioObject.currentTime = audioFileInfo.value.pauseTime
        }

        beginUpdateLoop()
        audioObject.volume = playbackVolume.value / 100
        audioObject.playbackRate = playbackRate.value
        audioObject.play()
        audioState.value = 'playing'
      }
    } else if (playRequest.audioFileInfo && audioFileInfo.value && playRequest.audioFileInfo.audioFileID === audioFileInfo.value.audioFileID) {
      if (audioState.value === 'paused' || audioState.value === 'pausing') {
        audioObject.currentTime = audioFileInfo.value.pauseTime
      } else if (audioState.value === 'stopped') {
        audioObject.currentTime = playRangeTrueMin.value
        audioObject.addEventListener('ended', onAudioFinished, { once: true })
      }

      beginUpdateLoop()
      audioObject.volume = playbackVolume.value / 100
      audioObject.playbackRate = playbackRate.value
      audioObject.play()
      audioState.value = 'playing'
    } else if (audioFileInfo.value && !playRequest.audioFileInfo) {
      if (playRequest.action === 'freeSeek' || playRequest.action === 'jumpSeek') {
        if (playRequest.freeSeek) {
          audioObject.currentTime = clamp(playRequest.freeSeek, playRangeTrueMin.value, playRangeTrueMax.value)
        } else if (playRequest.jumpSeek) {
          const newTime = audioObject.currentTime + playRequest.jumpSeek
          audioObject.currentTime = audioObject.currentTime = clamp(newTime, playRangeTrueMin.value, playRangeTrueMax.value)
        }
      } else if (audioState.value === 'paused' || audioState.value === 'pausing') {
        audioObject.currentTime = audioFileInfo.value.pauseTime
      } else if (audioState.value === 'stopped') {
        audioObject.currentTime = playRangeTrueMin.value
      }

      if (audioState.value === 'stopped') {
        audioObject.addEventListener('ended', onAudioFinished, { once: true })
      }

      beginUpdateLoop()
      audioObject.volume = playbackVolume.value / 100
      audioObject.playbackRate = playbackRate.value
      audioObject.play()
      audioState.value = 'playing'
    } else {
      stopAudioFile().then(() => {
        if (!playRequest.audioFileInfo) throw new Error('playAudioFile() playRequest.audioFileInfo disappeared before audio could be played')
        audioFileInfo.value = playRequest.audioFileInfo
        if (audioFileInfo.value.audioFile === undefined) throw new Error('Audio file missing 4432')
        audioObject = new Audio(URL.createObjectURL(audioFileInfo.value.audioFile))
        audioObject.addEventListener('canplay', () => {
          audioObject.currentTime = playRangeTrueMin.value
          audioObject.volume = playbackVolume.value / 100
          audioObject.playbackRate = playbackRate.value
          beginUpdateLoop()
          audioObject.addEventListener('ended', onAudioFinished, { once: true })
          audioObject.play()
          audioState.value = 'playing'
        }, { once: true })
      }).catch(err => console.error(err))
    }

    if (playRequest.openAudioBarController) audioBarControllerOpen.value = playRequest.openAudioBarController
  }

  function onAudioFinished () {
    if (!audioObject) throw new Error('stopAudioFile() called but no audioObject exists.')
    audioObject.removeEventListener('ended', onAudioFinished)
    if (vocabAudioFilePlayQueue.length > 0) {
      const nextAudio = vocabAudioFilePlayQueue.shift()
      if (nextAudio) {
        if (!vocabularyService) throw new Error('Failed to provide vocabularyService')
        vocabularyService.then((vocabService) => {
          vocabService.getAudio(nextAudio).then(audioData => {
            audioObject = new Audio(URL.createObjectURL(audioData.audio_blob))
            resetUpdateLoop()
            setAudioFileInfo(audioData)
            audioObject.addEventListener('canplay', () => {
              audioObject.currentTime = playRangeTrueMin.value
              audioObject.volume = playbackVolume.value / 100
              audioObject.playbackRate = playbackRate.value
              audioObject.addEventListener('ended', onAudioFinished, { once: true })
              audioObject.play()
            }, { once: true })
          })
        })
      } else throw new Error('vocabAudioFilePlayQueue has an empty element 2')
    } else if (repeatOption.value) {
      if (vocabLocalID.value) {
        if (!vocabularyService) throw new Error('Failed to provide vocabularyService')
        vocabularyService.then((vocabService) => {
          if (!vocabLocalID.value) throw new Error('playRequest.vocabLocalID is missing')
          vocabService.getAudiosIDsFromVocabulary(vocabLocalID.value).then((audioLocalIDs) => {
            if (audioLocalIDs.length <= 0) throw new Error('Vocab queried has no audio files')
            vocabAudioFilePlayQueue = []
            vocabAudioFilePlayQueue = audioLocalIDs
            const firstAudio = vocabAudioFilePlayQueue.shift()
            if (firstAudio) {
              vocabService.getAudio(firstAudio).then(audioData => {
                audioObject = new Audio(URL.createObjectURL(audioData.audio_blob))
                setAudioFileInfo(audioData)
                audioObject.addEventListener('canplay', () => {
                  audioObject.currentTime = playRangeTrueMin.value
                  audioObject.volume = playbackVolume.value / 100
                  audioObject.playbackRate = playbackRate.value
                  beginUpdateLoop()
                  audioObject.addEventListener('ended', onAudioFinished, { once: true })
                  audioObject.play()
                  audioState.value = 'playing'
                }, { once: true })
              }).catch(err => console.error(err))
            } else throw new Error('vocabAudioFilePlayQueue had an empty element')
          }).catch(err => console.error(err))
        }).catch(err => console.error(err))
      } else {
        if (!audioFileInfo.value) throw new Error('playAudioFile() audioFileInfo disappeared before audio could be played')
        resetUpdateLoop()
        audioObject.currentTime = playRangeTrueMin.value
        audioObject.volume = playbackVolume.value / 100
        audioObject.playbackRate = playbackRate.value
        audioObject.addEventListener('ended', onAudioFinished, { once: true })
        audioObject.play()
      }
    } else {
      if (audioState.value === 'stopped') return
      audioState.value = 'stopped'
      stopUpdateLoop()
    }
  }

  function setAudioFileInfo (daAudioData: AudioData) {
    audioFileInfo.value = {
      audioFile: daAudioData.audio_blob as File,
      audioFileName: daAudioData.filename,
      audioFileID: daAudioData.audioFileID,
      speedMultiplier: daAudioData.speedMultiplier,
      volumeMultipler: daAudioData.volumeMultipler,
      enabled: daAudioData.enabled,
      duration: daAudioData.duration,
      pauseTime: daAudioData.pauseTime,
      playRange: daAudioData.playRange,
      note: daAudioData.note,
      order: daAudioData.order
    }
  }

  function pauseAudioFile (): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      if (audioState.value === 'stopped' || audioState.value === 'paused') {
        return resolve(true)
      } else if (audioState.value === 'playing' || audioState.value === 'pausing') {
        if (!audioObject) return reject('stopAudioFile() called but no audioObject exists.')
        if (!audioFileInfo.value) throw new Error('onAudioPaused called but no audioFileInfo exists.')
        audioState.value = 'pausing'
        audioFileInfo.value.pauseTime = audioObject.currentTime
        audioObject.addEventListener('pause', () => {
          stopUpdateLoop()
          audioTimeWatchers.clear()
          audioState.value = 'paused'
          return resolve(true)
        }, { once: true })
        audioObject.pause()
      } else {
        return reject('pauseAudioFile() - uncovered audioState')
      }
    })
  }

  function stopAudioFile (): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      if (audioState.value === 'stopped') {
        return resolve(true)
      } else if (audioState.value === 'paused') {
        if (!audioObject) return reject('pause event fired but audioObject disappeared.')
        if (!audioFileInfo.value) throw new Error('stopAudioFile called but no audioFileInfo exists.')
        stopUpdateLoop()
        audioTimeWatchers.clear()
        audioState.value = 'stopped'
        audioObject.currentTime = playRangeTrueMin.value
        return resolve(true)
      } else if (audioState.value === 'playing' || audioState.value === 'pausing') {
        if (!audioObject) return reject('stopAudioFile() called but no audioObject exists.')
        audioState.value = 'pausing'
        audioObject.removeEventListener('ended', onAudioFinished)
        audioObject.addEventListener('pause', () => {
          if (!audioObject) return reject('pause event fired but audioObject disappeared.')
          if (!audioFileInfo.value) throw new Error('stopAudioFile called but no audioFileInfo exists.')
          stopUpdateLoop()
          audioTimeWatchers.clear()
          audioState.value = 'stopped'
          audioObject.currentTime = playRangeTrueMin.value
          return resolve(true)
        }, { once: true })
        audioObject.pause()
      } else {
        return reject('pauseAudioFile() - uncovered audioState')
      }
    })
  }

  watch(audioState, () => {
    audioStateChange$.next(audioState.value)
  })

  const getAudioObject = computed(() => {
    return audioObject
  })

  const playbackVolume = computed(() => {
    if (audioFileInfo.value) {
      return masterVolume.value * audioFileInfo.value.volumeMultipler
    } else {
      return masterVolume.value
    }
  })

  const playbackRate = computed(() => {
    if (audioFileInfo.value) {
      return masterPlayRate.value * audioFileInfo.value.speedMultiplier
    } else {
      return masterPlayRate.value
    }
  })

  watch(playbackVolume, () => {
    if (audioFileInfo.value) {
      audioObject.volume = playbackVolume.value / 100
    }
  })

  watch(playbackRate, () => {
    if (audioFileInfo.value) {
      audioObject.playbackRate = playbackRate.value
    }
  })

  return {
    audioState,
    audioFileInfo,
    pendingAction,
    audioActionRequest$,
    audioStateChange$,
    addAudioTimeWatcher,
    setVocabularyService,
    audioBarControllerOpen,
    getAudioObject,
    repeatOption,
    masterVolume,
    masterPlayRate,
    vocabLocalID
  }
})
