import { InventoryData } from "./interfaces";

interface DetailsProps {
    details: InventoryData;
}

export const Details: React.FC<DetailsProps> = ({ details }) => {
    return (
        <div className="w-[35%] h-full bg-black/50 border-l-2 border-gold">
            <div className="w-full h-full flex flex-col px-4 py-2 gap-2">
                {details ? (
                    <>
                        <div className="flex justify-between w-full">
                            <span className="px-1 text-gold text-2xl/8 tracking-wider">
                                {details.name}
                            </span>
                            <div className="px-1 text-base">
                                Version {details.version}
                            </div>
                        </div>
                        <div className="flex gap-4 items-end">
                            <div className="w-32 h-32 border-white border-2 rounded-semi">
                                {details.item(true)}
                            </div>
                            <a
                                href={details.redirect}
                                target="_blank"
                                className="flex items-center justify-center py-0.5 px-12 rounded-semi text-sm bg-sea-green hover:bg-sea-green-bleak transition-colors active:scale-[0.98] tracking-[1px]"
                            >
                                Use
                            </a>
                        </div>
                        <div className="px-1 text-sm">
                            Owned <span className="text-gold">1x</span>
                        </div>
                        <div className="h-0.5 bg-gold" />
                        <div
                            className={`w-full h-0 grow overflow-y-auto scrollbar`}
                        >
                            <div className="w-full flex flex-col h-full gap-4 font-century-gothic text-sm tracking-[1px]">
                                {details.description.map(
                                    (desc: string, i: number) => (
                                        <span key={i}>{desc}</span>
                                    )
                                )}
                            </div>
                        </div>
                        <div className="h-0.5 bg-gold" />
                        <div className="tracking-[1px] w-full flex flex-col">
                            <span className="font-bold">Affiliation</span>
                            {details.affiliation ? (
                                <>
                                    <span className="text-base">
                                        {details.affiliation.name}
                                    </span>
                                    <a
                                        className="font-century-gothic textsm hover:text-gold transition-colors"
                                        href={details.affiliation.link}
                                        target="_blank"
                                    >
                                        {details.affiliation.link}
                                    </a>
                                </>
                            ) : (
                                <span>Self</span>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="w-full text-[2rem]">??????????</div>
                )}
            </div>
        </div>
    );
};
