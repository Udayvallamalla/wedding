export function FloatingDecor() {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {[...Array(10)].map((_, index) => (
        <span
          className="floating-heart absolute text-[#c99862]/45"
          style={{
            left: `${8 + index * 9}%`,
            animationDelay: `${index * 1.15}s`,
          }}
          key={index}
        >
          &hearts;
        </span>
      ))}
    </div>
  )
}
