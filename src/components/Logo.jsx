export default function Logo({ id = 'lg' }) {
  return (
    <a href="#top" className="flex items-center gap-2 text-[1.4rem] font-extrabold tracking-tight max-[560px]:text-[1.25rem]" aria-label="Vela AI home">
      <svg viewBox="0 0 100 100" className="h-[30px] w-[30px] flex-none" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7c5cff" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <path d="M12 14l38 72 38-72H70L50 52 30 14z" fill={`url(#${id})`} />
      </svg>
      <span>
        Vela<em className="gradient-text not-italic">AI</em>
      </span>
    </a>
  );
}
