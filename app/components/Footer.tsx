'use client'

import Link from 'next/link'
import { SOCIALS } from './socials'
import { Roll } from './ui'

export function Footer() {
  return (
    <footer className="bg-ink text-paper px-4 md:px-8 pt-20 pb-6 overflow-hidden border-t border-paper/15">
      <div className="label grid grid-cols-2 md:grid-cols-12 gap-4 mb-20">
        <div className="md:col-start-5 md:col-span-2 flex flex-col gap-1">
          <span className="opacity-50 mb-2">Location:</span>
          <span>Shinagawa,</span>
          <span>Tokyo, Japan</span>
        </div>
        <div className="md:col-span-2 flex flex-col gap-1">
          <span className="opacity-50 mb-2">Links:</span>
          <Link href="/privacy-policy" className="roll-host"><Roll>Privacy Policy</Roll></Link>
        </div>
        <div className="md:col-span-2 flex flex-col gap-1">
          <span className="opacity-50 mb-2">Contact:</span>
          <Link href="/#contact" className="roll-host"><Roll>Form</Roll></Link>
        </div>
        <div className="md:col-span-2 flex flex-col gap-1">
          <span className="opacity-50 mb-2">Follow:</span>
          {SOCIALS.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="roll-host">
              <Roll>{`${s.label} ↗`}</Roll>
            </a>
          ))}
        </div>
      </div>

      <p className="display text-center leading-[0.78] tracking-[-0.04em]" style={{ fontSize: 'clamp(5rem, 18vw, 17rem)' }} aria-hidden>
        KIA
      </p>

      <div className="label flex justify-between border-t border-paper/25 pt-3 mt-4 opacity-70">
        <span>© {new Date().getFullYear()} KIA Inc.</span>
        <span>All rights reserved.</span>
      </div>
    </footer>
  )
}
