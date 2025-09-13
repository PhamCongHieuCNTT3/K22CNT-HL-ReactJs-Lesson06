import React from 'react'

export default function PchFuncComp(PchProps) {
  return (
    <div className='alert alert-danger'>
        <h2>Function Component Demo</h2>
        <h3>Welcome to, {PchProps.name} - {PchProps.age}</h3>
    </div>
  )
}