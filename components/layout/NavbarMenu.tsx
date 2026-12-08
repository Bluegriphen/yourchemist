/* eslint-disable react-hooks/set-state-in-effect */
// 'use client'

// import React, { useState } from 'react'
// import Link from 'next/link'

// export interface SubCondition {
//   title: string
//   description: string
//   href: string
//   image: string
// }

// export interface MenuCategory {
//   id: string
//   label: string
//   href: string
//   conditions: SubCondition[]
// }

// interface NavbarMenuProps {
//   categories: MenuCategory[]
//   viewAllLabel?: string
//   viewAllHref?: string
//   onClose?: () => void
// }

// const NavbarMenu = ({
//   categories,
//   viewAllLabel = 'View all conditions',
//   viewAllHref = '/conditions',
//   onClose,
// }: NavbarMenuProps) => {
//   const [activeCatIndex, setActiveCatIndex] = useState(0)
//   const [activeSubIndex, setActiveSubIndex] = useState(0)

//   const currentCategory = categories[activeCatIndex] || categories[0]
//   const currentCondition =
//     currentCategory?.conditions[activeSubIndex] ||
//     currentCategory?.conditions[0]

//   const handleCategoryHover = (index: number) => {
//     setActiveCatIndex(index)
//     setActiveSubIndex(0) // Reset middle selection when switching category
//   }

//   if (!currentCategory) return null

//   return (
//     <div className="w-full bg-blck rounded-[20px] border border-slate-100 bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
//       <div className="grid grid-cols-1 divide-y divide-gray-200 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
//         {/* COLUMN 1: Main Categories */}
//         <div className="flex flex-col justify-between pb-4 lg:pr-6 lg:pb-0">
//           <div className="flex flex-col gap-1.5">
//             {categories.map((category, idx) => {
//               const isActive = idx === activeCatIndex
//               return (
//                 <Link
//                   key={category.id}
//                   href={category.href}
//                   onMouseEnter={() => handleCategoryHover(idx)}
//                   onClick={onClose}
//                   className={`flex items-center justify-between rounded-[6px] px-4 py-3 text-[15px] font-medium transition-all ${
//                     isActive
//                       ? 'border border-gray-300 bg-white text-[#0B3B45]'
//                       : 'border border-transparent text-[#0B3B45] hover:bg-slate-50'
//                   }`}
//                 >
//                   <span>{category.label}</span>
//                   {isActive && (
//                     <span className="text-gray-500 transition-transform">
//                       →
//                     </span>
//                   )}
//                 </Link>
//               )
//             })}
//           </div>

//           <Link
//             href={viewAllHref}
//             onClick={onClose}
//             className="mt-6 inline-flex items-center gap-2 px-4 text-[14px] font-medium text-primary transition hover:opacity-80"
//           >
//             <span>{viewAllLabel}</span>
//             <span>→</span>
//           </Link>
//         </div>

//         {/* COLUMN 2: Conditions / Sub-items */}
//         <div className="flex flex-col gap-2 py-4 lg:px-6 lg:py-0">
//           {currentCategory.conditions.map((item, idx) => {
//             const isSelected = idx === activeSubIndex
//             return (
//               <Link
//                 key={item.title}
//                 href={item.href}
//                 onMouseEnter={() => setActiveSubIndex(idx)}
//                 onClick={onClose}
//                 className={`block rounded-[8px] p-4 transition-all ${
//                   isSelected
//                     ? 'border border-gray-300 bg-white'
//                     : 'border border-transparent hover:bg-slate-50'
//                 }`}
//               >
//                 <h4 className="text-[16px] font-medium text-[#0B3B45]">
//                   {item.title}
//                 </h4>
//                 <p className="mt-1.5 text-[13px] leading-relaxed text-gray-500">
//                   {item.description}
//                 </p>
//               </Link>
//             )
//           })}
//         </div>

//         {/* COLUMN 3: Featured Preview Image + Get Started */}
//         <div className="flex flex-col items-center justify-between pt-4 lg:pl-6 lg:pt-0">
//           {currentCondition && (
//             <>
//               <Link
//                 href={currentCondition.href}
//                 onClick={onClose}
//                 className="group block w-full overflow-hidden rounded-[12px]"
//               >
//                 <img
//                   src={currentCondition.image}
//                   alt={currentCondition.title}
//                   className="h-[240px] w-full object-cover transition-transform duration-300 group-hover:scale-105"
//                 />
//               </Link>

//               <Link
//                 href={currentCondition.href}
//                 onClick={onClose}
//                 className="mt-4 text-[15px] font-medium text-primary transition hover:underline"
//               >
//                 Get Started
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default NavbarMenu

'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import ArrowIcon from '../icons/ArrowIcon'
import { MenuTabKey } from '@/lib/types'
import { MENU_DATA } from '@/lib/data'

interface NavbarMenuProps {
  activeTab?: MenuTabKey
}

const NavbarMenu: React.FC<NavbarMenuProps> = ({ activeTab = 'nhs' }) => {
  const currentMenu = MENU_DATA[activeTab]

  const [activeCategoryIdx, setActiveCategoryIdx] = useState<number>(
    currentMenu.defaultCategoryIndex ?? 0
  )
  const [activeConditionIdx, setActiveConditionIdx] = useState<number>(0)

  useEffect(() => {
    setActiveCategoryIdx(currentMenu.defaultCategoryIndex ?? 0)
    setActiveConditionIdx(0)
  }, [activeTab, currentMenu.defaultCategoryIndex])

  const selectedCategory =
    currentMenu.categories[activeCategoryIdx] || currentMenu.categories[0]
  const selectedCondition =
    selectedCategory?.conditions[activeConditionIdx] || selectedCategory?.conditions[0]

  const handleCategorySelect = (index: number) => {
    setActiveCategoryIdx(index)
    setActiveConditionIdx(0)
  }

  return (
    <div className='w-full flex justify-center'>
      <div className='bg-white w-full max-w-[1166px] rounded-[8px] border border-[#ECECEC] flex gap-[20px] py-[20px] px-[24px] shadow-[0px_50px_24.6px_-32px_#0000001A]'>
        
        <div className='flex-1 flex flex-col justify-between'>
          <div className='flex flex-col gap-[6px]'>
            {currentMenu.categories.map((category, index) => {
              const isActive = index === activeCategoryIdx
              return (
                <button
                  key={category.id}
                  type='button'
                  onMouseEnter={() => handleCategorySelect(index)}
                  onClick={() => handleCategorySelect(index)}
                  className={`w-full text-left rounded-[6px] px-[16px] py-[14px] flex items-center justify-between font-[400] text-[16px] text-[#0B333C] transition ${
                    isActive
                      ? 'border-[0.5px] border-[#4A5C6D] bg-white'
                      : 'border-[0.5px] border-transparent hover:bg-gray-50'
                  }`}
                >
                  <span>{category.title}</span>
                  {isActive && (
                    <span className='text-[#4A5C6D]'>
                      <ArrowIcon />
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div className='px-[16px] py-[8px]'>
            <Link
              href={currentMenu.viewAllLink}
              className='inline-flex items-center gap-[8px] font-[400] text-[14px] text-[#7CB530] hover:underline'
            >
              <span>View all conditions</span>
              <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className='w-[1px] bg-[#DFDFDF] self-stretch' />

        <div className='flex-1 flex flex-col gap-[6px]'>
          {selectedCategory?.conditions.map((condition, index) => {
            const isConditionActive = index === activeConditionIdx
            return (
              <Link
                key={condition.id}
                href={condition.link}
                onMouseEnter={() => setActiveConditionIdx(index)}
                className={`p-[16px] rounded-[4px] flex flex-col gap-[8px] transition ${
                  isConditionActive
                    ? 'bg-[#FAFAFA] border-[0.5px] border-[#4A5C6D]'
                    : 'border-[0.5px] border-transparent hover:bg-[#FAFAFA]'
                }`}
              >
                <p className='text-[#0B333C] text-[16px] font-[400] leading-tight'>
                  {condition.title}
                </p>

                <p className='text-[#6B7280] text-[14px] font-[400] leading-snug'>
                  {condition.description}
                </p>
              </Link>
            )
          })}
        </div>

        <div className='w-[1px] bg-[#DFDFDF] self-stretch' />

        <div className='flex-1 flex flex-col justify-between'>
          <div className='w-full rounded-[4px] overflow-hidden'>
            {selectedCondition?.image && (
              <Image
                src={selectedCondition.image}
                alt={selectedCondition.title}
                className='w-full h-auto object-cover'
              />
            )}
          </div>

          <div className='flex justify-center pt-[16px] pb-[4px]'>
            <Link
              href={selectedCondition?.link || '#'}
              className='text-[#7CB530] font-[400] text-[14px] hover:underline'
            >
              Get Started
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}

export default NavbarMenu
