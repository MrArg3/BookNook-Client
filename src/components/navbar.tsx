import Link from "next/link"
import Image from "next/image";

import { Menu } from "lucide-react"
import AuthNavControls from "@/components/auth-nav-controls"
import AuthNavLinks from "@/components/auth-nav-links"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function Navbar() {
  return (
    <header className="w-full border-b border-black/8 bg-white">
      <nav className="relative mx-auto flex h-13 max-w-[1300px] items-center justify-between gap-6 px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
           
             <Image
      src="/booknook-logo.webp"
      alt="BookNook Logo"
      width={150}
      height={40}
      priority
      className="h-8 w-auto object-contain sm:h-9"
    />

        </Link>

        <AuthNavLinks variant="desktop" />

        <AuthNavControls variant="desktop" />

        <Sheet>
          <SheetTrigger
            aria-label="Open navigation menu"
            className="grid size-10 shrink-0 place-items-center rounded-lg text-slate-800 transition-colors hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21F0] xl:hidden"
          >
            <Menu className="size-6" strokeWidth={1.75} />
          </SheetTrigger>
          <SheetContent side="right" className="p-0">
            <SheetHeader className="border-b border-black/8 px-6 py-5">
              <SheetTitle>
                <Link href="/" className="inline-flex">
                  <Image
                    src="/booknook-logo.webp"
                    alt="BookNook Logo"
                    width={150}
                    height={40}
                    priority
                    className="h-8 w-auto object-contain"
                  />
                </Link>
              </SheetTitle>
            </SheetHeader>

            <div>
              <AuthNavLinks variant="mobile" />
              <AuthNavControls variant="mobile" />
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
