<template>
  <section class="relative isolate pt-16 md:py-36">
    <div class="container mx-auto max-w-6xl px-4 md:pt-12 md:pt-36 grid md:grid-cols-[1.1fr,0.9fr] gap-10 items-center">
      <div>
        <h1 class="text-4xl md:text-6xl leading-tight font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent animate-gradient">
          DeFAI OS
        </h1>
        <p class="opacity-80 text-lg md:text-xl max-w-2xl">
          Hi, I'm Chris and <b>I am building an AI OS for Finance</b>.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#service" class="btn bg-gradient-to-r from-primary via-secondary to-accent animate-gradient text-base-100 border-0">Get Your Alpha</a>
          <a href="#book" class="btn btn-outline btn-primary">Read the Why (Free Book)</a>
          <a href="#about" class="btn btn-outline">About Me</a>
        </div>
        <div class="mt-6 text-sm opacity-70">
          <span class="inline-flex items-center gap-2">Fully automating my trading to enjoy life.</span>
        </div>
      </div>
      <div class="flex justify-center">
        <div class="avatar">
          <div class="w-48 rounded-2xl ring-gradient ringring-offset-2 ring-offset-base-100 shadow-xl rounded-full">
            <img :src="profileImage" alt="Chris profile" class=""/>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ profileImage?: string }>()
const profileImage = computed(() => props.profileImage ?? '/profile.jpg')
</script>
