<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue"
import { AgGridVue } from "ag-grid-vue3"
import type { GridApi, GridReadyEvent, ColDef, AutoGroupColumnDef } from "ag-grid-community"

import type { TreeItem } from "@/types"
import { TreeStore } from "@/store/tree-store"

import "ag-grid-community/styles/ag-grid.css"
import "ag-grid-community/styles/ag-theme-alpine.css"

const { items } = defineProps<{
  items: TreeItem[]
}>()

const gridApi = ref<GridApi | null>(null)
const treeStore = ref<TreeStore | null>(null)

treeStore.value = new TreeStore(items)

type TreeRow = {
  id: TreeItem["id"]
  label: string
  category: "Группа" | "Элемент"
  path: string
  index: number
}

type TreeStoreLike = Pick<TreeStore, "getItem" | "getChildren">

function buildRows(store: TreeStoreLike, rootItems: TreeItem[]): TreeRow[] {
  const result: TreeRow[] = []
  let index = 1

  const addItemWithChildren = (itemId: TreeItem["id"], path: string[]) => {
    const item = store.getItem(itemId)
    if (!item) return

    const currentPath = [...path, String(itemId)]
    const children = store.getChildren(itemId)

    result.push({
      id: item.id,
      label: item.label,
      category: children.length > 0 ? "Группа" : "Элемент",
      path: currentPath.join("/"),
      index: index++,
    })

    children.forEach((child) => addItemWithChildren(child.id, currentPath))
  }

  rootItems.forEach((root) => addItemWithChildren(root.id, []))

  return result
}

const rowData = computed(() => {
  if (!treeStore.value) return []

  const rootItems = items.filter((item) => item.parent === null)
  return buildRows(treeStore.value, rootItems)
})

const autoGroupColumnDef: AutoGroupColumnDef<TreeRow> = {
  headerName: "№ п/п",
  width: 60,
  valueGetter: (params) => params.data?.index,
  cellRendererParams: {
    suppressCount: true,
  },
}

const columnDefs: ColDef[] = [
  {
    headerName: "Категория",
    field: "category",
    width: 80,
    sortable: true,
  },
  {
    headerName: "Название",
    field: "label",
    width: 200,
    sortable: true,
  },
]

const groupDefaultExpanded = -1

const getDataPath = (data: TreeRow) => {
  return data.path.split("/")
}

const onGridReady = (params: GridReadyEvent) => {
  gridApi.value = params.api
  params.api.sizeColumnsToFit()
}

const handleResize = () => {
  if (gridApi.value) {
    gridApi.value.sizeColumnsToFit()
  }
}

onMounted(() => {
  window.addEventListener("resize", handleResize)
})

onUnmounted(() => {
  window.removeEventListener("resize", handleResize)
})
</script>

<template>
  <div class="tree-table-container">
    <AgGridVue
      class="ag-theme-alpine"
      :theme="'legacy'"
      :columnDefs="columnDefs"
      :rowData="rowData"
      :treeData="true"
      :getDataPath="getDataPath"
      :autoGroupColumnDef="autoGroupColumnDef"
      :groupDefaultExpanded="groupDefaultExpanded"
      @grid-ready="onGridReady"
    />
  </div>
</template>

<style scoped>
.tree-table-container {
  height: 600px;
  width: 100%;
}

.ag-theme-alpine {
  height: 100%;
  width: 100%;
}
</style>
