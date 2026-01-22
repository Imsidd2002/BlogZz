import React from 'react'
import blogLogo from '../assets/Blog-removebg-preview.png'

export default function Logo({ width = '700px' }) {
  return (
    <div className='flex items-center gap-1'>
      <img src={blogLogo} alt="Blog" style={{ width: width }} className='object-contain' />
    </div>
  )
}
