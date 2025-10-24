<template>
  <Topbar />
  <Wallpaper />
  <Video />
  <Core />
</template>

<script setup>
  import { ref, reactive, onMounted, onUnmounted } from "vue";
  import { useRoute } from "vue-router";
  import Topbar from "./components/Topbar.vue";
  import Wallpaper from "./components/Wallpaper.vue";
  import Video from "./components/Video.vue";
  import Core from "./components/Core.vue";
  import { useFlexible } from "./../../hooks/UseFelixble";

  onMounted(() => {
    useFlexible().flexible(document, window);
  });
</script>

<style type="text/css" scoped></style>
