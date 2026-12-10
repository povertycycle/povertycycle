import { TalentType } from "@/interfaces/skills";
import { useState } from "react";
import { TALENTS_HEIGHT, TALENTS_WIDTH } from "../../constants";
import { DetailsPayload } from "../../interfaces";
import { Details } from "./Details";
import { TalentTree } from "./TalentTree";

interface TreeviewProps {
  category: TalentType;
}

export const TreeView = ({ category }: TreeviewProps) => {
  const [details, setDetails] = useState<DetailsPayload | null>(null);

  return (
    <div className="max-sm:scale-50 max-sm:h-0 max-sm:grow sm:h-fit my-auto relative flex items-center justify-center">
      <div
        className="absolute max-sm:my-auto"
        style={{
          width: `${TALENTS_WIDTH}px`,
          height: `${TALENTS_HEIGHT}px`,
        }}
      >
        <TalentTree category={category} setDetails={setDetails} />
        {details && <Details data={details} />}
      </div>
    </div>
  );
};
