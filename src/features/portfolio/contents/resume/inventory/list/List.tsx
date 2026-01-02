import { Dispatch, SetStateAction } from "react";
import { INVENTORY } from "../constants";
import { InventoryData } from "../interfaces";
import { Item } from "./Item";

interface ListProps {
    selected: number;
    setSelected: Dispatch<SetStateAction<number>>;
}

export const List: React.FC<ListProps> = ({ selected, setSelected }) => {
    return (
        <div
            className={`w-1/3 h-full flex flex-col gap-2 p-2 overflow-y-scroll scrollbar`}
        >
            {INVENTORY.map((item: InventoryData, i) => (
                <div key={i} onClick={() => setSelected(i)}>
                    <Item item={item} isSelected={selected === i} />
                </div>
            ))}
        </div>
    );
};
