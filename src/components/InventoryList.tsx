import { useEffect } from "react";
import { inventoryData } from "../lib/mock";
import { useInventoryStore } from "../stores/useInventoryStore";

export const InventoryList = () => {
    const { inventory, inventories, setInventory, addToCart } = useInventoryStore();

    useEffect(() => {
        setInventory(inventoryData)
    }, [])

    return <div>
        <div>Inventory List</div>
        <div className="flex gap-2">
            {inventory.map(item => {
                const inventoryItem = inventories[item.id];
                const quantity = inventoryItem?.quantity || item.quantity;

                return (
                    <div key={item.id}>
                        <div className="border rounded-lg"><p className="uppercase">{item.name}</p>
                            <p>quantity: {quantity}</p>
                            <p>unit price: {item.unitPrice}</p></div>
                        <button className="bg-blue-500 rounded-md px-2 mt-2" onClick={() => addToCart(item.id, quantity)}>Add to Cart</button>
                    </div>
                )
            })}
        </div>
    </div>
}