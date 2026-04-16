<template>
  <canvas class="fit" ref="canvasRef" id="vocab-prog-pie">
    Your browser does not support the canvas element.
  </canvas>
</template>

<script setup lang="ts">
import { nextTick, ref, Ref, watch } from 'vue'
import { Nullable } from '@/types'
import { useGlobalStore } from '@/stores/global-store'
import { storeToRefs } from 'pinia'

const globalStore = useGlobalStore()
const { appState } = storeToRefs(globalStore)

let canvasCTX: Nullable<CanvasRenderingContext2D> = null
const canvasRef: Ref<InstanceType<typeof HTMLCanvasElement> | null> = ref<InstanceType<typeof HTMLCanvasElement> | null>(null)

watch(() => appState.value.mainPageWidth, () => {
  reloadCanvas()
})

function resizeCanvas () {
  if (canvasRef.value === null) throw new Error('resizeCanvas::Canvas not found')

  const displayWidth = canvasRef.value.clientWidth
  const displayHeight = canvasRef.value.clientHeight

  if (canvasRef.value.width !== displayWidth || canvasRef.value.height !== displayHeight) {
    canvasRef.value.width = displayWidth
    canvasRef.value.height = displayHeight

    drawChart()
  }
}

function drawChart () {
  if (canvasRef.value === null) throw new Error('drawChart::Canvas not found')
  if (canvasCTX === null) throw new Error('drawChart::CanvasCTX is empty')

  canvasCTX.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height)
  const coreVBaseLine = 0.3
  const padding = 0.05
  const barWidth = 0.1
  const textPaddingRight = 0.02
  canvasCTX.font = '14px Roboto'
  canvasCTX.strokeStyle = 'black'

  // bar centers
  const vBaseLineHeight = canvasRef.value.height - (canvasRef.value.height * 2 * padding)
  const hBaseLineWidth = canvasRef.value.width * (1 - coreVBaseLine - padding)
  const spacingWidth = (1 - barWidth * 5) / 6

  canvasCTX.strokeStyle = 'blue'
  const startX = canvasRef.value.width * coreVBaseLine
  const startY = canvasRef.value.height - (canvasRef.value.height * padding)

  const barCenters = [
    1 * spacingWidth + 0 * barWidth + (barWidth / 2),
    2 * spacingWidth + 1 * barWidth + (barWidth / 2),
    3 * spacingWidth + 2 * barWidth + (barWidth / 2),
    4 * spacingWidth + 3 * barWidth + (barWidth / 2),
    5 * spacingWidth + 4 * barWidth + (barWidth / 2)
  ]

  const barLables = ['Unfamiliar', 'Learning', 'Reviewing', 'Maintaining', 'Mastered']
  const barColors = ['#22223b', '#4a4e69', '#9a8c98', '#c9ada7', '#f2e9e4']

  const barLengths = [0.3, 0.2, 0.1, 0.2, 0.2]

  canvasCTX.textAlign = 'end'
  canvasCTX.textBaseline = 'middle'
  for (let i = 0; i < 5; i++) {
    canvasCTX.fillStyle = 'black'
    canvasCTX.fillText(barLables[i], startX - textPaddingRight * canvasRef.value.width, startY - barCenters[i] * vBaseLineHeight)
    canvasCTX.fillStyle = barColors[i]
    canvasCTX.fillRect(startX, startY - barCenters[i] * vBaseLineHeight - (barWidth / 2) * vBaseLineHeight, barLengths[i] * hBaseLineWidth, barWidth * vBaseLineHeight)
  }

  canvasCTX.strokeStyle = 'black'
  // vertical base line
  canvasCTX.beginPath()
  canvasCTX.moveTo(canvasRef.value.width * coreVBaseLine, canvasRef.value.height * padding)
  canvasCTX.closePath()
  canvasCTX.lineTo(canvasRef.value.width * coreVBaseLine, canvasRef.value.height - (canvasRef.value.height * padding))
  canvasCTX.stroke()

  // horizontal base line
  canvasCTX.beginPath()
  canvasCTX.moveTo(canvasRef.value.width * coreVBaseLine, canvasRef.value.height - (canvasRef.value.height * padding))
  canvasCTX.lineTo(canvasRef.value.width * coreVBaseLine + canvasRef.value.width - (canvasRef.value.width * (coreVBaseLine + padding)), canvasRef.value.height - (canvasRef.value.height * padding))
  canvasCTX.stroke()
}

function reloadCanvas () {
  nextTick(() => {
    if (canvasRef.value === null) throw new Error('reloadCanvas::Canvas not found')
    canvasCTX = canvasRef.value.getContext('2d')
    if (canvasCTX === null) throw new Error('reloadCanvas::CanvasCTX is empty')
    resizeCanvas()
  })
}

reloadCanvas()

defineExpose({
  reloadCanvas
})

</script>

<style scoped>
</style>
