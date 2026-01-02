import { InventoryData } from "../interfaces";

interface ItemProps {
    item: InventoryData;
    isSelected: boolean;
}

export const Item: React.FC<ItemProps> = ({ item, isSelected }) => {
    return (
        <div
            className={`w-full flex gap-4 h-12 bg-white/10 p-2 rounded-sm cursor-pointer items-center ${
                isSelected
                    ? "brightness-100"
                    : "brightness-50 sm:hover:brightness-90"
            }`}
        >
            <div className={` w-8 h-8 flex items-center justify-center`}>
                {item ? (
                    item.item()
                ) : (
                    <i className="text-[2rem] ri-question-mark" />
                )}
            </div>
            <div className="">{item?.name ?? "?????"}</div>
            <span className="ml-auto">{item?.name ? "x1" : "x0"}</span>
        </div>
    );
};
