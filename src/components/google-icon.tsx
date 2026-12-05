type GoogleIconProps = {
  className?: string
}

export default function GoogleIcon({
  className = "size-[18px]",
}: GoogleIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.4 5.4 0 0 1-2.32 3.54v2.91h3.76c2.2-2.02 3.58-5.02 3.58-8.69Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.76-2.91c-1.05.7-2.39 1.12-4.17 1.12-3.2 0-5.91-2.16-6.88-5.07H1.24v3.01A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.12 14.24a7.2 7.2 0 0 1 0-4.48V6.75H1.24a12.02 12.02 0 0 0 0 10.5l3.88-3.01Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.33-3.33C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.24 6.75l3.88 3.01C6.09 6.91 8.8 4.75 12 4.75Z"
      />
    </svg>
  )
}
