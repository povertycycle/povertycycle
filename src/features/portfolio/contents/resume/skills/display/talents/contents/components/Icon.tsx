import { CUSTOM_ICONS } from "@/constants/icons";
import { SIZE } from "../../constants";

interface IconProps {
  active: boolean;
  icon: string;
  color: string;
}

export const Icon = ({ active, icon, color }: IconProps) => {
  const { background, Icon } = getIconData(icon, color);
  const rounded = active ? "rounded-md" : "rounded-full";

  return (
    <div
      className={`${rounded} ${background} border-gold border-2 shadow-icon relative z-2 aspect-square overflow-hidden flex items-center justify-center`}
      style={{
        fontSize: `${SIZE / 2}px`,
        height: `${SIZE}px`,
      }}
    >
      {Icon}
    </div>
  );
};

function getIconData(icon: string, color: string) {
  return icon.startsWith("cust")
    ? CUSTOM_ICONS[icon.replace("cust-", "")]
    : {
        Icon: (
          <i className={icon.startsWith("ri") ? icon : "ri-question-mark"} />
        ),
        background: color,
      };
}
