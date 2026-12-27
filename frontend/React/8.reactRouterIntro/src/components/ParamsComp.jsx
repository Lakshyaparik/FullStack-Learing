import React from 'react'
import { useParams } from 'react-router'

const ParamsComp = () => {
  const {id} = useParams()
  return (
    <div>
      ParamsComp: {id}
    </div>
  )
}

export default ParamsComp