export type InventoryData = {
  name: string;
  item: (full?: boolean) => React.ReactNode;
  version: string;
  redirect: string;
  description: string[];
  affiliation: {
    name: string;
    link: string;
  } | null;
};
