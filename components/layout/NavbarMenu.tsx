'use client'

import React, { useState } from 'react'
import Link from 'next/link'

export interface SubCondition {
  title: string
  description: string
  href: string
  image: string
}

export interface MenuCategory {
  id: string
  label: string
  href: string
  conditions: SubCondition[]
}

interface NavbarMenuProps {
  categories: MenuCategory[]
  viewAllLabel?: string
  viewAllHref?: string
  onClose?: () => void
}

const NavbarMenu = ({
  categories,
  viewAllLabel = 'View all conditions',
  viewAllHref = '/conditions',
  onClose,
}: NavbarMenuProps) => {
  const [activeCatIndex, setActiveCatIndex] = useState(0)
  const [activeSubIndex, setActiveSubIndex] = useState(0)

  const currentCategory = categories[activeCatIndex] || categories[0]
  const currentCondition =
    currentCategory?.conditions[activeSubIndex] ||
    currentCategory?.conditions[0]

  const handleCategoryHover = (index: number) => {
    setActiveCatIndex(index)
    setActiveSubIndex(0) // Reset middle selection when switching category
  }

  if (!currentCategory) return null

  return (
    <div className="w-full rounded-[20px] border border-slate-100 bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
      <div className="grid grid-cols-1 divide-y divide-gray-200 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {/* COLUMN 1: Main Categories */}
        <div className="flex flex-col justify-between pb-4 lg:pr-6 lg:pb-0">
          <div className="flex flex-col gap-1.5">
            {categories.map((category, idx) => {
              const isActive = idx === activeCatIndex
              return (
                <Link
                  key={category.id}
                  href={category.href}
                  onMouseEnter={() => handleCategoryHover(idx)}
                  onClick={onClose}
                  className={`flex items-center justify-between rounded-[6px] px-4 py-3 text-[15px] font-medium transition-all ${
                    isActive
                      ? 'border border-gray-300 bg-white text-[#0B3B45]'
                      : 'border border-transparent text-[#0B3B45] hover:bg-slate-50'
                  }`}
                >
                  <span>{category.label}</span>
                  {isActive && (
                    <span className="text-gray-500 transition-transform">
                      →
                    </span>
                  )}
                </Link>
              )
            })}
          </div>

          <Link
            href={viewAllHref}
            onClick={onClose}
            className="mt-6 inline-flex items-center gap-2 px-4 text-[14px] font-medium text-primary transition hover:opacity-80"
          >
            <span>{viewAllLabel}</span>
            <span>→</span>
          </Link>
        </div>

        {/* COLUMN 2: Conditions / Sub-items */}
        <div className="flex flex-col gap-2 py-4 lg:px-6 lg:py-0">
          {currentCategory.conditions.map((item, idx) => {
            const isSelected = idx === activeSubIndex
            return (
              <Link
                key={item.title}
                href={item.href}
                onMouseEnter={() => setActiveSubIndex(idx)}
                onClick={onClose}
                className={`block rounded-[8px] p-4 transition-all ${
                  isSelected
                    ? 'border border-gray-300 bg-white'
                    : 'border border-transparent hover:bg-slate-50'
                }`}
              >
                <h4 className="text-[16px] font-medium text-[#0B3B45]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-[13px] leading-relaxed text-gray-500">
                  {item.description}
                </p>
              </Link>
            )
          })}
        </div>

        {/* COLUMN 3: Featured Preview Image + Get Started */}
        <div className="flex flex-col items-center justify-between pt-4 lg:pl-6 lg:pt-0">
          {currentCondition && (
            <>
              <Link
                href={currentCondition.href}
                onClick={onClose}
                className="group block w-full overflow-hidden rounded-[12px]"
              >
                <img
                  src={currentCondition.image}
                  alt={currentCondition.title}
                  className="h-[240px] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              <Link
                href={currentCondition.href}
                onClick={onClose}
                className="mt-4 text-[15px] font-medium text-primary transition hover:underline"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default NavbarMenu