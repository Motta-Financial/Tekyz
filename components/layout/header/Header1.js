"use client"
import Link from "next/link"
import Menu from "../Menu"

export default function Header1({ scroll, isMobileMenu, handleMobileMenu }) {
  return (
    <>
      <header className={`header-area ${scroll ? "sticky-menu" : ""}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="logo">
              <Link href="/" className="text-2xl font-bold">
                Motta Financial
              </Link>
            </div>

            <nav className="hidden lg:block">
              <Menu />
            </nav>

            <div className="flex items-center gap-4">
              <Link href="#contact" className="btn bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                Let's Talk
              </Link>

              <button className="lg:hidden" onClick={handleMobileMenu}>
                <span className="text-2xl">☰</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu lg:hidden ${isMobileMenu ? "active" : ""}`}>
          <div className="p-6">
            <Menu />
          </div>
        </div>
      </header>
    </>
  )
}
