'use client'

import Link from 'next/link'
import { Roll } from './ui'

export function Footer() {
  return (
    <footer className="bg-ink text-white px-4 md:px-8 pt-20 pb-6 overflow-hidden">
      <div className="label grid grid-cols-2 md:grid-cols-12 gap-4 mb-20">
        <p className="col-span-2 md:col-span-4 mincho normal-case tracking-normal text-base leading-[2] opacity-80 max-w-sm">
          株式会社KIAは、不動産・人材広告・キッチンカー・美容室の4事業で「答えは行動の先にある」を体現する会社です。
        </p>
        <div className="md:col-start-7 md:col-span-2 flex flex-col gap-1">
          <span className="text-tangerine mb-2">Location:</span>
          <span>Shinagawa,</span>
          <span>Tokyo, Japan</span>
        </div>
        <div className="md:col-span-2 flex flex-col gap-1">
          <span className="text-tangerine mb-2">Links:</span>
          <Link href="/about-ceo" className="roll-host"><Roll>About CEO</Roll></Link>
          <Link href="/privacy-policy" className="roll-host"><Roll>Privacy Policy</Roll></Link>
        </div>
        <div className="md:col-span-2 flex flex-col gap-1">
          <span className="text-tangerine mb-2">Contact:</span>
          <a href="#contact" className="roll-host"><Roll>Form</Roll></a>
        </div>
      </div>

      <p className="display text-center leading-[0.78] tracking-[-0.04em]" style={{ fontSize: '38vw' }} aria-hidden>
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4d6bff] via-[#9b6bff] to-tangerine">KIA</span>
      </p>

      <div className="label flex justify-between border-t border-white/20 pt-3 mt-4 opacity-70">
        <span>© {new Date().getFullYear()} KIA Inc.</span>
        <span>All rights reserved.</span>
      </div>
    </footer>
  )
}
