<template>
  <q-btn round :color="buttonColor" :icon="buttonIcon" size="sm" class="self-center q-mx-sm" @click="playOrStop"/>
</template>

<script setup lang="ts">
import { AudioState, Vocabulary } from '@/types'
import { inject, computed, ref } from 'vue'
// import { AUDIO_SERVICE_KEY } from '@/services/keys'

interface Props {
  vocabulary: Vocabulary;
}
const props = defineProps<Props>()
// const audioService = inject<AudioService>(AUDIO_SERVICE_KEY)
const audioState = ref('stopped' as AudioState)

const buttonIcon = computed(() => {
  return audioState.value === 'stopped' ? 'play_arrow' : 'stop'
})

const buttonColor = computed(() => {
  return audioState.value === 'stopped' ? 'green' : 'red'
})

function audioStopped ():void {
  audioState.value = 'stopped'
}

function playOrStop (): void {
  console.log('TODO')
}
</script>
