import React from 'react'
import DrillingChild from './DrillingChild'

const DrillingParent = () => {
  let data1="hello BABY"
  return (
    <div>
        <h1>Drilling Parent</h1>
        <DrillingChild deta1={data1}/>
    </div>
  )
}

export default DrillingParent