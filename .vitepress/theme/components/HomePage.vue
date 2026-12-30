<script setup lang="ts">
import metadata from "@config/metadata";
import { VPTeamMembers } from "vitepress/theme";
</script>

<template>
  <div class="content">
    <div class="content-container">
      <main class="main">
        <div class="vp-doc" mt-10 flex flex-col items-center>
          <h2 id="meet-the-team" font-normal op50 p="t-10 b-2">
            The creator of {{ metadata.siteName }}
          </h2>
          <div w-full p-10>
            <VPTeamMembers
              size="small"
              :members="metadata.creator"
              flex
              justify-center
            />
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
