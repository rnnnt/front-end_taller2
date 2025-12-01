import React, { useState } from 'react'
import { ClothingContext } from './context'
import { getClothing } from '../services/ClothingService'

function ClothingProvider({children}) {
  
  const [clothing, setClothing] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const loadClothing = () => {
    setLoading(true)
    setError(null)
    getClothing()
      .then((response)=>setClothing(response))
      .catch((e)=>setError(e))
      .finally(()=>{
        setLoading(false)
      })
    
  }
  const globalState = {clothing, loadClothing, loading, error}

  return (
    <ClothingContext.Provider value={globalState}>{children}</ClothingContext.Provider>
  )
}

export default ClothingProvider
