import { Controllers } from "@/features/portfolio/controllers/Controllers";
import React, { useState } from "react";
import { INVENTORY } from "./constants";
import { Details } from "./Details";
import styles from "./inventory.module.scss";
import { List } from "./list/List";

export const Inventory: React.FC = () => {
    const [selected, setSelected] = useState<number>(0);

    return (
        <div
            className={`flex flex-col w-full h-full items-end justify-between font-market-deco select-none relative`}
        >
            <div
                className={`${styles.inventoryAnim} w-full h-0 grow flex items-start justify-between`}
            >
                <List selected={selected} setSelected={setSelected} />
                <Details details={INVENTORY[selected]} />
            </div>
            <Controllers tag="inventory" />
        </div>
    );
};
