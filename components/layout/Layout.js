"use client"
import { useEffect, useState } from "react"
import BackToTop from "../elements/BackToTop"
import DataBg from "../elements/DataBg"
import Footer1 from "./footer/Footer1"
import Header1 from "./header/Header1"

export default function Layout({ headerStyle, footerStyle, children }) {
  const [scroll, setScroll] = useState(0)
  const [isMobileMenu, setMobileMenu] = useState(false)
  const handleMobileMenu = () => {
    setMobileMenu(!isMobileMenu)
    !isMobileMenu
      ? document.body.classList.add("mobile-menu-visible")
      : document.body.classList.remove("mobile-menu-visible")
  }

  const [isSearch, setSearch] = useState(false)
  const handleSearch = () => setSearch(!isSearch)

  const [isOffcanvus, setOffcanvus] = useState(false)
  const handleOffcanvus = () => setOffcanvus(!isOffcanvus)

  useEffect(() => {
    document.addEventListener("scroll", () => {
      const scrollCheck = window.scrollY > 100
      if (scrollCheck !== scroll) {
        setScroll(scrollCheck)
      }
    })
  }, [])

  return (
    <>
      <DataBg />
      {headerStyle == 1 ? (
        <Header1
          scroll={scroll}
          isMobileMenu={isMobileMenu}
          handleMobileMenu={handleMobileMenu}
          isSearch={isSearch}
          isOffcanvus={isOffcanvus}
          handleOffcanvus={handleOffcanvus}
          handleSearch={handleSearch}
        />
      ) : null}

      {children}

      {footerStyle == 1 ? <Footer1 /> : null}
      <BackToTop />
    </>
  )
}
