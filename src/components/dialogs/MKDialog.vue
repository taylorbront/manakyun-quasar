<template>
  <!-- Don't add any padding/margins to this q-dialog element -->
  <q-dialog class="relative-position" v-bind="props">
    <q-card class="relative-position columm no-wrap max-dialog-height" :class="[cardClasses]" bordered square flat>
      <slot></slot>
    </q-card>

  </q-dialog>
</template>

<style lang="css">
</style>

<script setup lang="ts">
import { QDialog, QDialogProps } from 'quasar'

type MKDialogOptions = QDialogProps & {
  cardClasses?: unknown
};

const props = defineProps<MKDialogOptions>()

</script>
