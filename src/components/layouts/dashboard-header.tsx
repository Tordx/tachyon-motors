import React from 'react'

type Props = {
  title: string;
}

const DashboardHeader = ({title}: Props) => {
  return (
    <div className='w-full px-4 py-2'>
      <span className='text-3xl text-black font-bold capitalize'>manage {title}</span>
    </div>
  )
}

export default DashboardHeader;