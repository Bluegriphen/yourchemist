// "use client";

// import React, { useState } from 'react'
// import Link from 'next/link';
// import Image from 'next/image';
// import Logo from "@/public/Logo.svg";
// import ChevronDown from '../icons/ChevronDown';
// import Search from '../icons/Search';
// import ShoppingCart from '../icons/ShoppingCart';
// import Button from '../ui/Button';
// import MapPin from '../icons/MapPin';

// const navItems = [
//   {
//     label:"NHS Care & Support",
//     hasDropdown:true,
//     items:["NHS Prescription", "Pharmacy First", "Flu Vaccinations."],

//   },
//   {
//     label: "Everyday Ailments",
//     hasDropdown: true,
//     items: ["Allergies & Hayfever", "Cold & Flu", "Pain Relief"],
//   },
//   {
//     label: "Lifestyle treatments",
//     hasDropdown: true,
//     items: ["Weight Management", "Hair Loss", "Travel Health"],
//   },
//   {
//     label: "Shop",
//     hasDropdown: false,
//     src: "/shop",
//   },
// ]
// const Navbar = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [openDropDown, setOpenDropDown] = useState<string | null>(null); 
//   return (
//     <header className='sticky top-7 sm:px-6   z-30'>
//       <div className='flex justify-between'>
//         <div className='text-main flex gap-[20px] ml-4 font-[400]'>
//           <Link href="#" className='text-[16px]'>About</Link>
//     <span>|</span>
//           <Link href="#">Contact us</Link>
//     <span>|</span>
//           <Link href="#" >Account Login</Link>
//         </div>
//          <Link
//                   href="/pharmacy-finder"
//                   className="inline-flex items-center gap-1 font-semibold text-brand-teal hover:text-brand-green"
//                 ><MapPin/> Pharmacy Finder
//                 </Link>
//       </div>
//       <nav className='mx-auto flex justify-between bg-white py-3 px-6 rounded-[30px] shadow-[0px_0.48px_9.97px_0px_#FAAE4303,0px_1.09px_22.64px_0px_#FAAE4304,0px_1.89px_39.41px_0px_#FAAE4305,0px_3.01px_62.61px_0px_#FAAE4306,0px_4.64px_96.6px_0px_#FAAE4307,0px_7.24px_150.74px_0px_#FAAE4308,0px_12.01px_250px_0px_#FAAE430D,0px_24px_250px_0px_#FAAE430D]  items-center'>

//         {/* logo  */}
//         <Link href="#">
//         <Image
//         src={Logo}
//         alt="Logo"/></Link>

//         {/* nav link  */}
//         <div className="hidden items-center gap-7 lg:flex">
//           {navItems.map((item)=>(

//             <div key={item.label} className='group relative'>
              
//               {item.hasDropdown ? 
//               <button className='flex items-center gap-0.5 font-medium text-[14px]'>
//                 {item.label}
//                 <span><ChevronDown/></span>
//               </button>
//               :(<Link href="#" className='font-medium text-[14px'>{item.label}</Link>)
//               }

//               {/* DropDown  */}
//               {/* {item.hasDropdown && item.items &&(
//                 <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
//                   <div className="w-52 rounded-2xl border border-slate-100 bg-white p-2 shadow-lg">
//                     {item.items.map((subItem) => (
//                       <Link
//                         key={subItem}
//                         href="#"
//                         className="block rounded-xl px-3.5 py-2 text-sm text-[#0B3B45] transition-colors hover:bg-slate-50 hover:text-[#7DC22B]"
//                       >
//                         {subItem}
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               )} */}
//               {item.hasDropdown && item.items &&(
//                 <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
//                   <div className="w-52 rounded-2xl border border-slate-100 bg-white p-2 shadow-lg">
//                     {item.items.map((subItem) => (
//                       <Link
//                         key={subItem}
//                         href="#"
//                         className="block rounded-xl px-3.5 py-2 text-sm text-[#0B3B45] transition-colors hover:bg-slate-50 hover:text-[#7DC22B]"
//                       >
//                         {subItem}
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           ))}

//         </div>

//         {/* buttons  */}
//         <div className="flex gap-3 items-center">
//           <span className=' rounded-[100vw] h-11 w-11 hover:bg-primary'><Search/></span>
//           <span className=" rounded-[100vw] h-11 w-11 hover:bg-tibet"><ShoppingCart/></span>
//           <Button>Order Prescription</Button>
//         </div>
//       </nav>
//     </header>
//   )
// }

// export default Navbar

'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Logo from '@/public/Logo.svg'
import ChevronDown from '../icons/ChevronDown'
import Search from '../icons/Search'
import ShoppingCart from '../icons/ShoppingCart'
import Button from '../ui/Button'
import MapPin from '../icons/MapPin'
import NavbarMenu, { MenuCategory } from './NavbarMenu'

interface NavItem {
  label: string
  hasDropdown: boolean
  src?: string
  viewAllLabel?: string
  viewAllHref?: string
  categories?:MenuCategory[]
}

const navItems: NavItem[] = [
  {
    label: 'NHS Care & Support',
    hasDropdown: true,
    viewAllLabel: 'View all NHS services',
    viewAllHref: '/nhs-services',
    categories: [
      {
        id: 'nhs-prescription',
        label: 'NHS Prescription',
        href: '/nhs-prescription',
        conditions: [
          {
            title: 'Repeat Prescriptions',
            description: 'Order your regular NHS medicines online with free delivery.',
            href: '/nhs-prescription/repeat',
            image: '/images/conditions/colic.jpg', // Replace with your actual image paths
          },
          {
            title: 'One-Off Prescriptions',
            description: 'Fast dispensing and doorstep delivery for acute prescriptions.',
            href: '/nhs-prescription/one-off',
            image: '/images/conditions/colic.jpg',
          },
        ],
      },
      {
        id: 'pharmacy-first',
        label: 'Pharmacy First',
        href: '/pharmacy-first',
        conditions: [
          {
            title: 'Earache & Sinusitis',
            description: 'Quick clinical advice and treatment without waiting for a GP.',
            href: '/pharmacy-first/earache',
            image: '/images/conditions/colic.jpg',
          },
        ],
      },
      {
        id: 'flu-vaccinations',
        label: 'Flu Vaccinations',
        href: '/flu-vaccinations',
        conditions: [
          {
            title: 'Seasonal Flu Jab',
            description: 'Book an appointment at your nearest branch in minutes.',
            href: '/flu-vaccinations/seasonal',
            image: '/images/conditions/colic.jpg',
          },
        ],
      },
    ],
  },
  {
    label: 'Everyday Ailments',
    hasDropdown: true,
    viewAllLabel: 'View all conditions',
    viewAllHref: '/conditions',
    categories: [
      {
        id: 'vaccinations',
        label: 'Vaccinations',
        href: '/conditions/vaccinations',
        conditions: [
          {
            title: 'Travel Vaccines',
            description: 'Stay protected abroad with tailored travel immunisations.',
            href: '/conditions/vaccinations/travel',
            image: '/images/conditions/colic.jpg',
          },
        ],
      },
      {
        id: 'bladder-intimate',
        label: 'Bladder & Intimate Health',
        href: '/conditions/bladder-intimate-health',
        conditions: [
          {
            title: 'UTI Relief',
            description: 'Fast-acting treatments and discreet clinical guidance.',
            href: '/conditions/bladder-intimate-health/uti',
            image: '/images/conditions/colic.jpg',
          },
        ],
      },
      {
        id: 'skin-scalp',
        label: 'Skin & Scalp Conditions',
        href: '/conditions/skin-scalp',
        conditions: [
          {
            title: 'Colic',
            description:
              'An earache refers to pain in one or both ears and can range from a dull.',
            href: '/conditions/skin-scalp/colic',
            image: '/images/conditions/colic.jpg',
          },
          {
            title: 'Constipation',
            description:
              'An earache refers to pain in one or both ears and can range from a dull.',
            href: '/conditions/skin-scalp/constipation',
            image: '/images/conditions/colic.jpg',
          },
          {
            title: 'Diarrhoea',
            description:
              'An earache refers to pain in one or both ears and can range from a dull.',
            href: '/conditions/skin-scalp/diarrhoea',
            image: '/images/conditions/colic.jpg',
          },
        ],
      },
      {
        id: 'pain-sleep',
        label: 'Pain, Sleep & General Wellness',
        href: '/conditions/pain-sleep',
        conditions: [
          {
            title: 'Migraine & Headaches',
            description: 'Targeted pain relief options recommended by our pharmacists.',
            href: '/conditions/pain-sleep/migraine',
            image: '/images/conditions/colic.jpg',
          },
        ],
      },
      {
        id: 'travel-parasite',
        label: 'Travel & Parasite Prevention',
        href: '/conditions/travel-parasite',
        conditions: [
          {
            title: 'Malaria Prevention',
            description: 'Antimalarial tablets tailored to your travel destination.',
            href: '/conditions/travel-parasite/malaria',
            image: '/images/conditions/colic.jpg',
          },
        ],
      },
    ],
  },
  {
    label: 'Lifestyle treatments',
    hasDropdown: true,
    viewAllLabel: 'View all treatments',
    viewAllHref: '/treatments',
    categories: [
      {
        id: 'weight-management',
        label: 'Weight Management',
        href: '/treatments/weight-management',
        conditions: [
          {
            title: 'Medical Weight Loss',
            description: 'Clinician-supervised weight management programmes.',
            href: '/treatments/weight-management/programmes',
            image: '/images/conditions/colic.jpg',
          },
        ],
      },
      {
        id: 'hair-loss',
        label: 'Hair Loss',
        href: '/treatments/hair-loss',
        conditions: [
          {
            title: 'Male Pattern Hair Loss',
            description: 'Proven clinically backed treatments delivered discreetly.',
            href: '/treatments/hair-loss/male',
            image: '/images/conditions/colic.jpg',
          },
        ],
      },
      {
        id: 'travel-health',
        label: 'Travel Health',
        href: '/treatments/travel-health',
        conditions: [
          {
            title: 'Jet Lag & Motion Sickness',
            description: 'Travel essentials to keep your journey comfortable.',
            href: '/treatments/travel-health/motion-sickness',
            image: '/images/conditions/colic.jpg',
          },
        ],
      },
    ],
  },
  {
    label: 'Shop',
    hasDropdown: false,
    src: '/shop',
  },
]

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  const currentNavItem = navItems.find(
    (item) => item.label === activeDropdown && item.hasDropdown
  )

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

        {/* Main Navbar Pill + Full-Width Mega Menu Wrapper */}
        <div className="relative">
          <nav className="mx-auto flex items-center justify-between rounded-[30px] bg-white px-6 py-3 shadow-[0px_0.48px_9.97px_0px_#FAAE4303,0px_1.09px_22.64px_0px_#FAAE4304,0px_1.89px_39.41px_0px_#FAAE4305,0px_3.01px_62.61px_0px_#FAAE4306,0px_4.64px_96.6px_0px_#FAAE4307,0px_7.24px_150.74px_0px_#FAAE4308,0px_12.01px_250px_0px_#FAAE430D,0px_24px_250px_0px_#FAAE430D]">
            {/* Logo */}
            <Link href="/">
              <Image src={Logo} alt="Logo" />
            </Link>

            {/* Nav Links */}
            <div className="hidden items-center gap-7 lg:flex">
              {navItems.map((item) => {
                const isOpen = activeDropdown === item.label

                return (
                  <div
                    key={item.label}
                    onMouseEnter={() =>
                      setActiveDropdown(item.hasDropdown ? item.label : null)
                    }
                  >
                    {item.hasDropdown ? (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDropdown(isOpen ? null : item.label)
                        }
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
                        href={item.src || '#'}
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

          {/* Mega Menu Dropdown */}
          {currentNavItem?.categories && (
            <div className="absolute left-0 top-full z-40 w-full pt-3">
              <NavbarMenu
                categories={currentNavItem.categories}
                viewAllLabel={currentNavItem.viewAllLabel}
                viewAllHref={currentNavItem.viewAllHref}
                onClose={() => setActiveDropdown(null)}
              />
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar 