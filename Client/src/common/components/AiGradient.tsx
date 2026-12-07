export default function AiGradient() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <linearGradient
          id="ai-gradient"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="24"
          y2="24"
        >
          <stop offset="0%" stopColor="#3046E8" />
          <stop offset="100%" stopColor="#9B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
}