import { useInventoryStore } from "../stores/useInventoryStore";

export const ShoppingCart = () => {
    const { inventories, removeFromCart, updateInventoryQuantity } = useInventoryStore()

    console.log("ShoppingCart inventories:", inventories);

    return <div className="min-w-500">
        <div>Shopping Cart</div>
        <div className="flex gap-2">
            {Object.keys(inventories).map((id) => {
                const idNumber = Number(id);
                const inventory = inventories[idNumber];

                return (
                    <div key={inventory.id} className="border rounded-lg p-2">
                        <p className="uppercase">{inventory.name}</p>
                        <p>unit price: {inventory.unitPrice}</p>

                        <div>
                            <button className="bg-yellow-500 rounded-md px-2 mt-2" onClick={() => updateInventoryQuantity(idNumber, "decrement")}>-</button>
                            <span className="mx-2">Count: {inventory.count}</span>
                            <button className="bg-green-500 rounded-md px-2 mt-2" onClick={() => updateInventoryQuantity(idNumber, "increment")}>+</button>
                        </div>

                        <button className="bg-red-500 rounded-md px-2 mt-2" onClick={() => removeFromCart(idNumber)}>Remove</button>
                    </div>
                )
            })}
        </div>
    </div>
}
