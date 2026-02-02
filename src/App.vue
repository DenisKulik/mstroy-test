<script setup lang="ts">
import { ref } from "vue"

import TreeTable from "@/components/TreeTable.vue"
import type { TreeItem } from "@/types"
import { mockItems } from "@/data/items"

const items = ref<TreeItem[]>(mockItems)
</script>

<template>
  <TreeTable :items />
</template>
