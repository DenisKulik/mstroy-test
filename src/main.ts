import { createApp } from "vue"

import App from "@/App.vue"

import "./style.css"

import { ModuleRegistry } from "ag-grid-community"
import {
  ClientSideRowModelModule,
  TextFilterModule,
  NumberFilterModule,
  DateFilterModule,
  ColumnAutoSizeModule,
} from "ag-grid-community"
import { TreeDataModule } from "ag-grid-enterprise"

ModuleRegistry.registerModules([
  ClientSideRowModelModule,
  TreeDataModule,
  TextFilterModule,
  NumberFilterModule,
  DateFilterModule,
  ColumnAutoSizeModule,
])

createApp(App).mount("#app")
