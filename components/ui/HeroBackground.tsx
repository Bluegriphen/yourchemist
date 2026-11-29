export function HeroBackground() {
  return (
    <div
        className="pointer-events-none absolute left-1/2 top-[204px] max-h-[729px]  -translate-x-1/2 rotate-0 bg-cover bg-center opacity-100"
        style={{
          backgroundImage: `
            linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.0342656) 47.26%, rgba(255, 255, 255, 0) 100%),
            linear-gradient(180deg, rgba(255, 255, 255, 0) 80.23%, #FFFFFF 100%),
            url('/images/hero-family.png')
          `,
        }}
        aria-hidden="true"
      />
  )
}
