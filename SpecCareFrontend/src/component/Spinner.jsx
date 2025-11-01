const Spinner = ({ Size = 8, borderSize = 2 }) => (
    <div className="z-50 flex items-center justify-center h-full">
        <div
            className={`w-${Size} h-${Size} border-${borderSize} border-t-[#216a70] border-gray-200 rounded-full animate-spin`}
            style={{
                width: `${Size * 0.25}rem`,
                height: `${Size * 0.25}rem`,
                borderWidth: `${borderSize}px`
            }}
        ></div>
    </div>
);

export default Spinner;
