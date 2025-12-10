<script setup>
// @ts-check
import { useTest } from './useTest';
const { x } = useTest();
</script>

<template>
  <div ref="x" />
</template>
