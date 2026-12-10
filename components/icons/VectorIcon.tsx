import React from 'react'

const VectorIcon = () => {
  return (
   <svg width="226" height="398" viewBox="0 0 226 398" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M173.263 394.269C295.532 272 170.028 142.67 3 6.32159V394.269H173.263Z" fill="white" fillOpacity="0.12" />
            <mask id="stroke0_332_1984" maskUnits="userSpaceOnUse" x="0" y="-0.730713" width="226" height="398" fill="black">
                <rect fill="white" y="-0.730713" width="226" height="398" />
                <path d="M173.263 394.269C295.532 272 170.028 142.67 3 6.32159V394.269H173.263Z" />
            </mask>
            <path d="M3 6.32159C170.028 142.67 295.532 272 173.263 394.269H3V6.32159Z" strokeWidth="6" stroke="white" mask="url(#stroke0_332_1984)" />
        </svg>
  )
}

export default VectorIcon


import { SVGProps } from "react"

export const WhiteLine = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg width="226" height="398" viewBox="0 0 226 398" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M173.263 394.269C295.532 272 170.028 142.67 3 6.32159V394.269H173.263Z" fill="white" fillOpacity="0.12" />
            <mask id="stroke0_332_1984" maskUnits="userSpaceOnUse" x="0" y="-0.730713" width="226" height="398" fill="black">
                <rect fill="white" y="-0.730713" width="226" height="398" />
                <path d="M173.263 394.269C295.532 272 170.028 142.67 3 6.32159V394.269H173.263Z" />
            </mask>
            <path d="M3 6.32159C170.028 142.67 295.532 272 173.263 394.269H3V6.32159Z" strokeWidth="6" stroke="white" mask="url(#stroke0_332_1984)" />
        </svg>




    )
}