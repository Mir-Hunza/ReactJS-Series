import React from 'react'
import RightContent from './rightContent'
import LeftContent from './leftContent'

const page1Content = (props) => {
  return (
    <div className='pb-16 pt-6 flex gap-10 items-center h-[90vh]  px-18'>
      <LeftContent/>
      <RightContent users={props.users}/>
    </div>
  )
}

export default page1Content
