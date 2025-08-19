import { create } from "zustand";
import { InventoryItem, InventoryResponse } from "../types/inventory.type";


interface InventoryState {
    inventory: InventoryResponse[]; // for render data
    setInventory: (data: InventoryResponse[]) => void;
    inventories: { [id: number]: InventoryItem }; // state to update quantities
    setInventories: (id: number, item: InventoryItem) => void;
    addToCart: (id: number, quantity: number) => void;
    removeFromCart: (id: number) => void;
    updateInventoryQuantity: (id: number, type: "increment" | "decrement") => void;
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
    inventory: [],
    setInventory: (inventory) => set({ inventory }),
    inventories: {},
    setInventories: (id, item) => set((state) => ({
        inventories: { ...state.inventories, [id]: item }
    })),
    addToCart: (id, quantity) => set((state) => {
        const inventoryItem = state.inventories[id];
        const count = inventoryItem ? inventoryItem.count + 1 : 1;
        const newQuantity = inventoryItem ? inventoryItem.quantity - 1 : quantity - 1;

        if (newQuantity < 0) return state; // Prevent adding to cart if no stock left

        return {
            inventories: {
                ...state.inventories,
                [id]: { ...inventoryItem, count, quantity: newQuantity }
            },
        };

    }),
    removeFromCart: (id) => set((state) => {
        const inventoryClone = { ...state.inventories }
        delete inventoryClone[id]

        return ({
            inventories: inventoryClone
        })
    }),
    updateInventoryQuantity: (id, type) => set((state) => {
        const count = state.inventories[id]?.count || 0;
        const inventoryQuantity = state.inventory.find(item => item.id === id)?.quantity || 0;
        const quantity = state.inventories[id]?.quantity || inventoryQuantity;

        const newCount = type === "increment" ? count + 1 : count - 1;
        const newQuantity = type === "increment" ? quantity - 1 : quantity + 1;

        if (newCount < 0 || newCount > inventoryQuantity || newQuantity < 0) return state; // Prevent negative counts or quantities

        return ({
            inventories: {
                ...state.inventories,
                [id]: {
                    ...state.inventories[id],
                    count: newCount,
                    quantity: newQuantity
                }
            }
        })
    }),
}))