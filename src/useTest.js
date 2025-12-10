import { shallowRef } from 'vue';

export function useTest() {
  /** @type {import('vue').ShallowRef<HTMLDivElement | null>} */
  const x = shallowRef(null);

  function doX() {
    x.value?.focus();
  }

  return {
    x,
    doX,
  }
}