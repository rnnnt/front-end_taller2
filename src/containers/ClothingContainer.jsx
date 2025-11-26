import React, { useContext, useEffect } from 'react'
import { ClothingContext } from '../providers/context'
import { ProgressSpinner } from 'primereact/progressspinner'
import ClothingTable from '../components/ClothingTable'
import { Button } from 'primereact/button'

export default function ClothingContainer() {

  const {loadClothing, clothing, loading} = useContext(ClothingContext)
  useEffect(() => {

    loadClothing()
  }, [])

  if (loading){
    return <div className="mt-5 mx-auto text-center">
      <ProgressSpinner style={{width: '50px', height: '50px'}} strokeWidth="8" fill="var(--surface-ground)"></ProgressSpinner>
    </div>  
  }
  
  return (
    <div>
      <Button label='Recargar' severity='info' onClick={()=>loadClothing()}></Button>
      <ClothingTable clothing={clothing}></ClothingTable>
    </div>
  )
}
