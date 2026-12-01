import React from 'react'

const Navber = () => {
  return (
    <div className='flex justify-between'>
      <div className="text-yellow-300 text-3xl">
        IconMart
      </div>
      <div className="flex gap-5 text-yellow-300">
        <div className="">Home</div>
        <div className="">Shop</div>
      </div>
      <div className="flex gap-2">
        <input type="text" />
        search
      </div>
    </div>
  )
}

export default Navber
