export type GraphicOptions = {
  bubbles: number;
  fishes: number;
  buildings: number;
  effects: number;
  overall: number;
};

export type AudioOptions = {
  audio: boolean;
  volume: number;
};

export type UserSettings = {
  graphicOptions: GraphicOptions;
  audioOptions: AudioOptions;
};
