import { ContainingProp } from '@/types';
import React, { ReactNode } from 'react'

const DashboardWrapper = ({children}: ContainingProp) => {
  return (
    <div className=' w-full h-full p-4 shadow-lg border border-gray-100 rounded-lg'>
        {children}
    </div>
  )
}

export default DashboardWrapper;