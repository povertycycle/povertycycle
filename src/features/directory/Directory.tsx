import { Navigation } from "./navigation/Navigation";
import { Raindrops } from "./raindrops/Raindrops";

export const Directory = () => {
  return (
    <div className="w-full h-dvh sm:h-screen flex flex-col items-center relative">
      <Raindrops />
      <Navigation />
    </div>
  );
};
