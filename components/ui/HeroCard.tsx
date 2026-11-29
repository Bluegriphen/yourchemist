import { ServiceItem } from '@/lib/types'
import React from 'react'
import { HeroCardIconOne } from '../icons/HeroCardIcon'

const HeroCard = () => {

  return (
    <div className='bg-[#70B916] max-w-[648px] w-full h-[216px]   rounded-[20px] relative'>
    <div>
        <div>
            <div>
                <h2 className='text-white text-[24px]'>Travel Vaccination</h2>
            </div>
            <p className='text-light-gray text-[16px] font-[400]'>Protect your trip with fast vaccinations for safe stress-free travel abroad anytime.</p>
        </div>
        <div></div>
    </div>
    <div className='absolute top-0 right-0'>
        <HeroCardIconOne/></div>  
    </div>
  )
}

export default HeroCard
