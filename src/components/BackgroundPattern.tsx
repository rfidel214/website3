export default function BackgroundPattern() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <svg
        className="absolute w-[200%] h-full -left-[50%]"
        viewBox="0 0 2880 1000"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top purple band */}
        <path
          d="M0 350 L1440 700 L2880 0 L2880 -100 L1440 600 L0 250 Z"
          fill="#d6bbfb"
          opacity="0.4"
        />
        {/* Bottom purple band */}
        <path
          d="M0 500 L1440 850 L2880 150 L2880 50 L1440 750 L0 400 Z"
          fill="#9e77ed"
          opacity="0.3"
        />
      </svg>
    </div>
  );
}
