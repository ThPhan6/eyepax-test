export interface InventoryResponse {
    id: number;
    name: string;
    unitPrice: number;
    quantity: number; // quantity in stock
}

export interface InventoryItem extends InventoryResponse {
    // additional properties specific to InventoryItem
    count: number; // quantity in cart
}