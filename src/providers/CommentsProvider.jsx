import React, { useState } from 'react'
import { CommentContext } from './context'
import { getComments } from '../services/CommentsService'

function CommentProvider({children}) {
  
  const [comment, setComment] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const loadComments = () => {
    setLoading(true)
    setError(null)
    getComments()
      .then((response)=>setComment(response))
      .catch((e)=>setError(e))
      .finally(()=>{
        setLoading(false)
      })
  }
  const globalState = {comment, loadComments}

  return (
    <CommentContext.Provider value={globalState}>{children}</CommentContext.Provider>
  )
}

export default CommentProvider
