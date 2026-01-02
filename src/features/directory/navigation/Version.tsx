const VERSION = "1.6.2";

export const Version: React.FC = () => {
    return (
        <div className="text-xs sm:text-sm font-century-gothic fixed top-0.5 sm:top-1 z-50 left-0 left-1 text-white opacity-50">
            Website v{VERSION}
        </div>
    );
};
