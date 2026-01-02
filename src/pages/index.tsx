import { MainContainer } from "@/features/main-page/MainContainer";
import { Suspense } from "react";

export default function Page() {
    return (
        <Suspense fallback={<RootPageLoader />}>
            <MainContainer />
        </Suspense>
    );
}

const RootPageLoader: React.FC = () => {
    return (
        <div className="absolute top-0 left-0 bg-black z-50 w-screen h-screen">
            Please wait . . .
        </div>
    );
};
