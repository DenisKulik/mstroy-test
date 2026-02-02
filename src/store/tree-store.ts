import type { TreeItem } from "@/types"

export class TreeStore {
  private originalItems: TreeItem[]
  private itemsById: Map<string | number, TreeItem>
  private childrenByParentId: Map<string | number, Set<string | number>>

  constructor(items: TreeItem[]) {
    this.originalItems = [...items]
    this.itemsById = new Map()
    this.childrenByParentId = new Map()
    this.rebuild()
  }

  private buildIndexes(items: TreeItem[]): void {
    items.forEach((item) => {
      this.itemsById.set(item.id, item)

      if (item.parent !== null) {
        let childrenSet = this.childrenByParentId.get(item.parent)
        if (!childrenSet) {
          childrenSet = new Set()
          this.childrenByParentId.set(item.parent, childrenSet)
        }
        childrenSet.add(item.id)
      }
    })
  }

  getAll(): TreeItem[] {
    return [...this.originalItems]
  }

  getItem(id: string | number): TreeItem | undefined {
    return this.itemsById.get(id)
  }

  getChildren(parentId: string | number): TreeItem[] {
    const childrenIds = this.childrenByParentId.get(parentId)
    if (!childrenIds) return []

    return Array.from(childrenIds)
      .map((childId) => this.itemsById.get(childId)!)
      .filter(Boolean)
  }

  getAllChildren(parentId: string | number): TreeItem[] {
    const allDescendantIds = this.getAllDescendantIds(parentId)
    const result = Array.from(allDescendantIds)
      .map((id) => this.itemsById.get(id)!)
      .filter(Boolean)
    return result
  }

  getAllParents(childId: string | number): TreeItem[] {
    const result: TreeItem[] = []

    const child = this.itemsById.get(childId)
    let currentId: string | number | null | undefined = child?.parent

    while (currentId !== undefined && currentId !== null) {
      const item = this.itemsById.get(currentId)
      if (!item) break

      result.unshift(item)
      currentId = item.parent
    }

    return result
  }

  addItem(item: TreeItem): void {
    if (this.itemsById.has(item.id)) {
      throw new Error(`Item with id ${item.id} already exists`)
    }

    this.originalItems = [...this.originalItems, item]
    this.rebuild()
  }

  removeItem(id: string | number): void {
    const item = this.itemsById.get(id)
    if (!item) return

    const allDescendantIds = this.getAllDescendantIds(id)
    const idsToRemove = new Set<string | number>([id, ...Array.from(allDescendantIds)])

    this.originalItems = this.originalItems.filter((it) => !idsToRemove.has(it.id))

    this.rebuild()
  }

  updateItem(updatedItem: TreeItem): void {
    const existingItem = this.itemsById.get(updatedItem.id)
    if (!existingItem) {
      throw new Error(`Item with id ${updatedItem.id} not found`)
    }

    const exists = this.itemsById.has(updatedItem.id)

    this.originalItems = exists
      ? this.originalItems.map((it) => (it.id === updatedItem.id ? updatedItem : it))
      : [...this.originalItems, updatedItem]

    this.rebuild()
  }

  private getAllDescendantIds(parentId: string | number): Set<string | number> {
    const allDescendants = new Set<string | number>()
    const stack = [parentId]

    while (stack.length > 0) {
      const currentId = stack.pop()!
      const children = this.childrenByParentId.get(currentId)

      if (children) {
        children.forEach((childId) => {
          if (!allDescendants.has(childId)) {
            allDescendants.add(childId)
            stack.push(childId)
          }
        })
      }
    }

    return allDescendants
  }

  rebuild(): void {
    this.itemsById.clear()
    this.childrenByParentId.clear()
    this.buildIndexes(this.originalItems)
  }
}
