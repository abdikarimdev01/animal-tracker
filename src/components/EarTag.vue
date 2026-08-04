<script setup>
defineProps({
  number: { type: String, required: true },
  size: { type: String, default: 'md' }, // sm | md | lg | xl
})

const sizeMap = {
  sm: { pad: '4px 14px 4px 22px', font: '15px', hole: 7, holeOffset: 9, radius: '8px' },
  md: { pad: '8px 20px 8px 30px', font: '20px', hole: 9, holeOffset: 12, radius: '10px' },
  lg: { pad: '10px 26px 10px 38px', font: '26px', hole: 11, holeOffset: 15, radius: '12px' },
  xl: { pad: '14px 34px 14px 48px', font: '36px', hole: 14, holeOffset: 19, radius: '14px' },
}
</script>

<template>
  <span
    class="relative inline-flex items-center font-mono font-bold"
    :style="{
      background: 'var(--color-tag-bg)',
      color: 'var(--color-pasture-dark)',
      border: '2px solid var(--color-pasture)',
      padding: sizeMap[size].pad,
      fontSize: sizeMap[size].font,
      borderRadius: sizeMap[size].radius,
      letterSpacing: '0.01em',
    }"
  >
    <span
      class="absolute rounded-full"
      :style="{
        left: sizeMap[size].holeOffset + 'px',
        top: '50%',
        transform: 'translateY(-50%)',
        width: sizeMap[size].hole + 'px',
        height: sizeMap[size].hole + 'px',
        background: 'var(--color-paper)',
        border: '2px solid var(--color-pasture)',
      }"
    />
    #{{ number }}
  </span>
</template>
