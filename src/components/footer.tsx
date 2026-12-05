import Image from "next/image"
import Link from "next/link"
import { Heart, Mail, MapPin, Share2 } from "lucide-react"

type IconProps = {
  className?: string
}

function FacebookIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
    </svg>
  )
}

function InstagramIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
    </svg>
  )
}

function TwitterIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M23.953 4.57a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 0 0-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.06a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.936 4.936 0 0 0 4.604 3.417 9.867 9.867 0 0 1-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0 0 7.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0 0 24 4.59z" />
    </svg>
  )
}

function YoutubeIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "Twitter", href: "https://twitter.com", Icon: TwitterIcon },
  { label: "YouTube", href: "https://youtube.com", Icon: YoutubeIcon },
]

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#0a0710]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(100deg,#07060a_0%,#0e0814_22%,#22102f_50%,#3d1558_72%,#5e1c94_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(85%_130%_at_100%_50%,rgba(217,70,239,0.32),rgba(126,34,206,0.16)_42%,transparent_68%)]" />
        <div className="absolute top-1/2 -right-40 size-[620px] -translate-y-1/2 rounded-full border border-white/[0.06]" />
        <div className="absolute top-1/2 -right-10 size-[380px] -translate-y-1/2 rounded-full border border-white/[0.06]" />
        <div className="absolute -top-56 right-24 size-[420px] rounded-full border border-white/[0.05]" />
        <div className="absolute top-1/2 -right-32 size-[520px] -translate-y-1/2 rounded-full bg-fuchsia-500/20 blur-[100px]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1300px] px-6">
        <div className="grid gap-12 pt-24 pb-16 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-white/10">
          {/* Brand */}
          <div className="lg:pr-10">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/booknook-logo.webp"
                alt="BookNook Logo"
                width={150}
                height={40}
                className="h-9 w-auto object-contain brightness-0 invert"
              />
            </Link>

            <h2 className="mt-8 font-alt text-xl font-bold text-white">
              Find it. Borrow it. Make time for it.
            </h2>
            <p className="mt-5 max-w-[490px] font-serif text-[15.5px] leading-8 text-[#c9bfd6]">
              A calm place to explore the library, organize your reading list,
              and follow a title from discovery to your hands.
            </p>
          </div>

          {/* Contact */}
          <div className="lg:px-14">
            <div className="flex items-center gap-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10">
                <Mail
                  className="size-5 text-violet-300"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <h2 className="font-alt text-xl font-bold text-white">
                Reach Our Team
              </h2>
            </div>

            <ul className="mt-10 space-y-7 font-serif text-[15.5px] text-white/85">
              <li>
                <Link
                  href="mailto:hello@booknook.com"
                  className="flex items-center gap-4 transition-colors hover:text-violet-300"
                >
                  <Mail
                    className="size-5 shrink-0 text-violet-300"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  support@booknook.com
                </Link>
              </li>
              <li className="flex items-center gap-4">
                <MapPin
                  className="size-5 shrink-0 text-violet-300"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                Dhaka, Bangladesh
              </li>
            </ul>
          </div>

          {/* Follow */}
          <div className="lg:pl-14">
            <div className="flex items-center gap-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10">
                <Share2
                  className="size-5 text-violet-300"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <h2 className="font-alt text-xl font-bold text-white">
                Stay connected with us!
              </h2>
            </div>

            <ul className="mt-10 flex items-center gap-4">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid size-12 place-items-center rounded-2xl bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
                  >
                    <Icon className="size-[26px]" />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-[380px] font-serif text-[15.5px] leading-8 text-[#c9bfd6]">
              Follow new arrivals and reading highlights across our channels.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 font-serif text-[15px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026{" "}
            <Link
              href="/"
              className="font-semibold text-[#f6850b] hover:underline"
            >
              BookNook
            </Link>
            . Rights Reserved.
          </p>
          <p className="flex items-center gap-2 italic">
            <Heart
              className="size-4 fill-red-500 text-red-500"
              aria-hidden="true"
            />
            Turn the page, keep the question.
          </p>
        </div>
      </div>
    </footer>
  )
}
