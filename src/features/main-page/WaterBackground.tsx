export const WaterBackground: React.FC = () => {
    return (
        <div
            style={{
                background: `linear-gradient(180deg, rgba(0, 0, 0, 1) 25%, #136087 100%)`,
            }}
            className="absolute z-0 left-0 top-0 h-[200vh] w-screen"
        >
            <div className="dark-water w-full h-full" />
        </div>
    );
};
