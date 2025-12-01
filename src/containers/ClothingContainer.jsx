import React, { useContext, useEffect, useState } from 'react'
import { ClothingContext, CommentContext } from '../providers/context'
import { ProgressSpinner } from 'primereact/progressspinner'
import ClothingTable from '../components/ClothingTable'
import { Button } from 'primereact/button'
import { Message } from 'primereact/message';
import { Panel } from 'primereact/panel'

export default function ClothingContainer() {

  const {loadClothing, clothing, loading, error} = useContext(ClothingContext)
  const {loadComments, comment} = useContext(CommentContext)

  const [selectedClothing, setSelectedClothing] = useState(null)
  const [filteredComments, setFilteredComments] = useState([])

  useEffect(() => {
    loadClothing()
  }, [])

  useEffect(()=> {
    loadComments()
  }, [])

  const handleViewComments = (clothingItem) => {
    setSelectedClothing(clothingItem)

    const result = comment.filter((c)=> c.id === clothingItem.id)
    setFilteredComments(result)
  }

  if (loading){
    return <div className="mt-5 mx-auto text-center">
      <ProgressSpinner style={{width: '50px', height: '50px'}} strokeWidth="8" fill="var(--surface-ground)"></ProgressSpinner>
    </div>  
  }
  if (error){
    return <Message severity='error' text={error?.message}></Message>
  }
  
  return (
    <div className="mt-5 text-center">      
      <Button label='Recargar' severity='info' onClick={()=>loadClothing()}></Button>
      <div className='row justify-content-center'>        
        <div className="col-md-7">
          <ClothingTable clothing={clothing} onViewComments={handleViewComments}></ClothingTable>
        </div>
        <div className="col-md-5">
          <Panel header='Comentarios'>
            {selectedClothing ? (
              <>
                <h5 className='text-muted'>Prenda: {selectedClothing.title}</h5>

                {filteredComments.length > 0 ? (
                  filteredComments.map((c)=>(
                    <div key={c.id} className='mb-3 p-2 border-bottom'>
                      <strong>{c.email}</strong>
                      <p className='m-0'>{c.body}</p>
                    </div>
                  ))
                ) : (
                  <p className='textmuted'>No hay comentarios aquí</p>
                )}
              </>
              ) : (
                <p className='textmuted'>Selecciona una prenda para ver sus comentarios</p>
            )}
          </Panel>
        </div>
      </div>
    </div>
    
  )
}
