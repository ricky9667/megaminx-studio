import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const newSiteUrl = 'https://apps.ricky-hu.com/cube-image-studio/megaminx/'

/** Tells visitors on page load that the editor now lives in Cube Image Studio. */
export function MovedDialog() {
  const dialog = useRef<HTMLDialogElement>(null)
  const primary = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    // StrictMode runs effects twice in development; opening an open modal would throw.
    if (dialog.current?.open) return
    dialog.current?.showModal()
    // React does not render the autofocus attribute that showModal() looks for, so focus the main action here.
    primary.current?.focus()
  }, [])
  return (
    <dialog ref={dialog} aria-labelledby="moved-title" aria-describedby="moved-description" className="moved-dialog m-auto w-[min(28rem,calc(100vw-2rem))] rounded-2xl border bg-surface p-6 text-foreground shadow-2xl">
      <h1 id="moved-title" className="text-lg font-semibold tracking-tight">Megaminx Studio has moved</h1>
      <div id="moved-description" className="mt-2 space-y-2 text-sm text-muted-foreground">
        <p>It is now part of <strong className="text-foreground">Cube Image Studio</strong>, which also colors the 3x3 and Pyraminx.</p>
        <p>Your saved Megaminx colors carry over the first time you open it. This site is no longer updated.</p>
      </div>
      <form method="dialog" className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="submit" variant="ghost" className="rounded-lg">Stay here</Button>
        <Button asChild className="gap-2 rounded-lg"><a ref={primary} href={newSiteUrl}>Open Cube Image Studio<ArrowRight size={16} aria-hidden="true"/></a></Button>
      </form>
    </dialog>
  )
}
