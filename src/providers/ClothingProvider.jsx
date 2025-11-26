import React, { useState } from 'react'
import { ClothingContext } from './context'
import { getClothing } from '../services/ClothingService'

function ClothingProvider({children}) {
  
  const [clothing, setClothing] = useState([])
  const [loading, setLoading] = useState(false)
  const loadClothing = () => {
    setLoading(true)
    getClothing()
      .then((response)=>setClothing(response))
      .finally(()=>{
        setLoading(false)
      })
    
  }
  const globalState = {clothing, loadClothing, loading}

  return (
    <ClothingContext.Provider value={globalState}>{children}</ClothingContext.Provider>
  )
}

export default ClothingProvider
