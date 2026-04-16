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

function fillWedge (radius: number, startAngle: number, endAngle: number, fillColor: string) {
  if (canvasRef.value === null) throw new Error('drawChart::Canvas not found')
  if (canvasCTX === null) throw new Error('drawChart::CanvasCTX is empty')

  canvasCTX.beginPath()
  canvasCTX.moveTo(canvasRef.value.width / 2, canvasRef.value.height / 2)
  canvasCTX.arc(canvasRef.value.width / 2, canvasRef.value.height / 2, radius, startAngle, endAngle)
  canvasCTX.closePath()
  canvasCTX.fillStyle = fillColor
  canvasCTX.fill()
  canvasCTX.strokeStyle = fillColor
  canvasCTX.stroke()
}

function drawChart () {
  if (canvasRef.value === null) throw new Error('drawChart::Canvas not found')
  if (canvasCTX === null) throw new Error('drawChart::CanvasCTX is empty')

  canvasCTX.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height)
  const pieRadius = (Math.min(canvasRef.value.width, canvasRef.value.height) / 2) * 0.8
  const textRadius = (Math.min(canvasRef.value.width, canvasRef.value.height) / 2) * 0.85
  canvasCTX.font = '14px Roboto'

  let startAngle = 1.5 * Math.PI
  let endAngle = 0
  const deltaAngle = 2 * Math.PI / 5

  // https://coolors.co/palettes/trending
  endAngle = startAngle + deltaAngle
  fillWedge(pieRadius, startAngle, endAngle, '#22223b')

  startAngle = endAngle
  endAngle = startAngle + deltaAngle
  fillWedge(pieRadius, startAngle, endAngle, '#4a4e69')

  startAngle = endAngle
  endAngle = startAngle + deltaAngle
  fillWedge(pieRadius, startAngle, endAngle, '#9a8c98')

  startAngle = endAngle
  endAngle = startAngle + deltaAngle
  fillWedge(pieRadius, startAngle, endAngle, '#c9ada7')

  startAngle = endAngle
  endAngle = startAngle + deltaAngle
  fillWedge(pieRadius, startAngle, endAngle, '#f2e9e4')

  canvasCTX.fillStyle = 'black'
  canvasCTX.strokeStyle = 'black'
  canvasCTX.textAlign = 'start'

  // TODO put percentages below label by using measureText
  // https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/measureText
  startAngle = 1.5 * Math.PI
  endAngle = startAngle + deltaAngle
  let theta = (endAngle - startAngle) / 2
  let finalX = (canvasRef.value.width / 2) + textRadius * Math.sin(theta)
  let finalY = (canvasRef.value.height / 2) - textRadius * Math.cos(theta)
  canvasCTX.fillText('Unfamiliar', finalX, finalY)

  canvasCTX.textBaseline = 'top'
  startAngle = 1.5 * Math.PI
  endAngle = startAngle + deltaAngle + (deltaAngle / 2)
  theta = endAngle - 2 * Math.PI
  finalX = (canvasRef.value.width / 2) + textRadius * Math.cos(theta)
  finalY = (canvasRef.value.height / 2) + textRadius * Math.sin(theta)
  canvasCTX.fillText('Learning', finalX, finalY)

  startAngle = 1.5 * Math.PI
  endAngle = startAngle + 2 * deltaAngle + (deltaAngle / 2)
  theta = endAngle - 2 * Math.PI
  finalX = (canvasRef.value.width / 2) + textRadius * Math.cos(theta)
  finalY = (canvasRef.value.height / 2) + textRadius * Math.sin(theta)
  canvasCTX.fillText('Reviewing', finalX, finalY)

  canvasCTX.textAlign = 'end'
  startAngle = 1.5 * Math.PI
  endAngle = startAngle + 3 * deltaAngle + (deltaAngle / 2)
  theta = endAngle - 2 * Math.PI
  finalX = (canvasRef.value.width / 2) + textRadius * Math.cos(theta)
  finalY = (canvasRef.value.height / 2) + textRadius * Math.sin(theta)
  canvasCTX.fillText('Maintaining', finalX, finalY)

  canvasCTX.textBaseline = 'bottom'
  canvasCTX.textAlign = 'end'
  startAngle = 1.5 * Math.PI
  endAngle = startAngle + 4 * deltaAngle + (deltaAngle / 2)
  theta = endAngle - 2 * Math.PI
  finalX = (canvasRef.value.width / 2) + textRadius * Math.cos(theta)
  finalY = (canvasRef.value.height / 2) + textRadius * Math.sin(theta)
  canvasCTX.fillText('Mastered', finalX, finalY)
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
