
'use client'

import {  useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Logo from '@/public/Logo.svg'
import ChevronDown from '../icons/ChevronDown'
import Search from '../icons/Search'
import ShoppingCart from '../icons/ShoppingCart'
import Button from '../ui/Button'
import MapPin from '../icons/MapPin'
import { MenuTabKey, NavItem } from '@/lib/types'
import NavbarMenu from './NavbarMenu'

const NAV_ITEMS: NavItem[] = [
  {
    label:"NHS Care & Support",
    hasDropdown:true,
    menuKey:'nhs',
  },
  {
    label:'Everyday Ailments',
    hasDropdown:true,
    menuKey:'everyday',
  },
  {
    label:'Lifestyle treatments',
    hasDropdown:true,
    menuKey:'lifestyle',
  }
]

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState<MenuTabKey | null>(null)

  const handleToggle = (key?: MenuTabKey)=>{
    if(!key) return
    setActiveDropdown((prev) => (prev === key ? null : key))
  }

  return (
    <header
      className="sticky top-7 z-30 sm:px-6"
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="mx-auto max-w-[1318px]">
        {/* Top Bar */}
        <div className="mb-2 flex justify-between text-sm">
          <div className="text-main ml-4 flex gap-[20px] font-[400]">
            <Link href="/about" className="text-[16px] hover:text-primary">
              About
            </Link>
            <span>|</span>
            <Link href="/contact" className="hover:text-primary">
              Contact us
            </Link>
            <span>|</span>
            <Link href="/login" className="hover:text-primary">
              Account Login
            </Link>
          </div>
          <Link
            href="/pharmacy-finder"
            className="text-brand-teal hover:text-brand-green inline-flex items-center gap-1 font-semibold"
          >
            <MapPin /> Pharmacy Finder
          </Link>
        </div>

        {/*  Navbar */}
        <div className="relative">
          <nav className="mx-auto flex items-center justify-between rounded-[30px] bg-white px-6 py-3 shadow-[0px_0.48px_9.97px_0px_#FAAE4303,0px_1.09px_22.64px_0px_#FAAE4304,0px_1.89px_39.41px_0px_#FAAE4305,0px_3.01px_62.61px_0px_#FAAE4306,0px_4.64px_96.6px_0px_#FAAE4307,0px_7.24px_150.74px_0px_#FAAE4308,0px_12.01px_250px_0px_#FAAE430D,0px_24px_250px_0px_#FAAE430D]">
            {/* Logo */}
            <Link href="/">
              <Image src={Logo} alt="Logo" />
            </Link>

            {/* Nav Links */}
            <div className="hidden items-center gap-7 lg:flex">
              {NAV_ITEMS.map((item) => {
                const isOpen =  Boolean(item.menuKey && activeDropdown === item.menuKey)

                return (
                  <div
                    key={item.label}
                    onMouseEnter={() =>
                      setActiveDropdown(item.menuKey ? item.menuKey : null)
                    }
                  >
                    {item.hasDropdown ? (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => handleToggle(item.menuKey)}
                        className={`flex items-center gap-1 text-[14px] font-medium transition-colors ${
                          isOpen ? 'text-primary' : 'hover:text-primary'
                        }`}
                      >
                        {item.label}
                        <span
                          className={`transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        >
                          <ChevronDown />
                        </span>
                      </button>
                    ) : (
                      <Link
                        href={item.href || '#'}
                        className="text-[14px] font-medium hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Search"
                className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-primary/10"
              >
                <Search />
              </button>
              <Link
                href="/cart"
                aria-label="Shopping Cart"
                className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-tibet"
              >
                <ShoppingCart />
              </Link>
              <Button>Order Prescriptions</Button>
            </div>
          </nav>

         
          {activeDropdown && (
            <div>

              <NavbarMenu activeTab={activeDropdown}/>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar 