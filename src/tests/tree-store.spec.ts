import { describe, it, expect, beforeEach } from "vitest"

import { TreeStore } from "@/store/tree-store"
import { mockItems } from "@/data/items"

describe("TreeStore", () => {
  let treeStore: TreeStore

  beforeEach(() => {
    treeStore = new TreeStore(mockItems)
  })

  describe("getItem", () => {
    it("should return item by id", () => {
      const item = treeStore.getItem(1)
      expect(item).toEqual({ id: 1, parent: null, label: "Айтем 1" })
    })

    it("should return undefined for non-existent id", () => {
      const item = treeStore.getItem(999)
      expect(item).toBeUndefined()
    })
  })

  describe("getChildren", () => {
    it("should return direct children", () => {
      const children = treeStore.getChildren(1)
      expect(children).toHaveLength(2)
      expect(children.map((c) => c.id)).toEqual(expect.arrayContaining(["91064cee", 3]))
    })

    it("should return empty array for leaf node", () => {
      const children = treeStore.getChildren(7)
      expect(children).toEqual([])
    })
  })

  describe("getAllChildren", () => {
    it("should return all descendants", () => {
      const children = treeStore.getAllChildren(1)
      expect(children).toHaveLength(7)
      expect(children.map((c) => c.id)).toEqual(expect.arrayContaining(["91064cee", 3, 4, 5, 6, 7, 8]))
    })
  })

  describe("getAllParents", () => {
    it("should return all parents in correct order", () => {
      const parents = treeStore.getAllParents(7)
      expect(parents).toHaveLength(3)
      expect(parents[0]!.id).toBe(1)
      expect(parents[1]!.id).toBe("91064cee")
      expect(parents[2]!.id).toBe(4)
    })
  })

  describe("addItem", () => {
    it("should add new item", () => {
      const newItem = { id: 9, parent: 4, label: "Задача 1.3" }
      treeStore.addItem(newItem)

      const addedItem = treeStore.getItem(9)
      expect(addedItem).toEqual(newItem)

      const children = treeStore.getChildren(4)
      expect(children.map((c) => c.id)).toContain(9)
    })
  })

  describe("removeItem", () => {
    it("should remove item and its children", () => {
      treeStore.removeItem(4)

      expect(treeStore.getItem(4)).toBeUndefined()
      expect(treeStore.getItem(7)).toBeUndefined()
      expect(treeStore.getItem(8)).toBeUndefined()

      const children = treeStore.getChildren("91064cee")
      expect(children.map((c) => c.id)).not.toContain(4)
    })
  })

  describe("updateItem", () => {
    it("should update item", () => {
      const updatedItem = { id: 4, parent: 1, label: "Этап 1 (перенесён)" }
      treeStore.updateItem(updatedItem)

      const item = treeStore.getItem(4)
      expect(item).toEqual(updatedItem)

      const newParentChildren = treeStore.getChildren(1)
      expect(newParentChildren.map((c) => c.id)).toContain(4)
    })
  })

  describe("getAll", () => {
    it("should return all items", () => {
      const result = treeStore.getAll()
      expect(result).toHaveLength(8)
      expect(result.map((item) => item.id)).toEqual(expect.arrayContaining([1, "91064cee", 3, 4, 5, 6, 7, 8]))
    })
  })
})
