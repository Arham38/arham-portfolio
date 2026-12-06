const METEORS = [
  { top: '6%', left: '72%', width: '110px', delay: '0s', duration: '12s' },
  { top: '14%', left: '42%', width: '90px', delay: '4.5s', duration: '14s' },
  { top: '4%', left: '92%', width: '120px', delay: '8.5s', duration: '15s' },
] as const

export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="dot-grid-fade absolute inset-x-0 top-0 h-72 sm:h-96" />

      <div className="ambient-orb-a absolute -left-32 -top-28 h-80 w-80 rounded-full blur-3xl sm:h-[420px] sm:w-[420px]" />
      <div className="ambient-orb-b absolute -right-32 top-16 h-80 w-80 rounded-full blur-3xl sm:h-[420px] sm:w-[420px]" />

      <div className="absolute inset-x-0 top-0 h-80 overflow-hidden sm:h-96">
        {METEORS.map((meteor) => (
          <span
            key={`${meteor.top}-${meteor.left}`}
            style={{
              top: meteor.top,
              left: meteor.left,
              width: meteor.width,
              animationDelay: meteor.delay,
              animationDuration: meteor.duration,
            }}
            className="meteor-streak"
          />
        ))}
      </div>
    </div>
  )
}
