import { InventoryList } from "../../components/InventoryList";
import { ShoppingCart } from "../../components/ShoppingCart";

export const MainPage = () => {
    return (
        <div>
            <h1>Welcome to EyePax App</h1>
            <div>
                <InventoryList />
                <ShoppingCart />
            </div>
        </div>
    );
};
