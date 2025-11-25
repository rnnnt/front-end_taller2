import React from 'react'
import { PostsContext } from './context'

function PostsProvider({children}) {
  const globalState = {}
  
  return (
    <PostsContext.Provider value={globalState}>{children}</PostsContext.Provider>
  )
}

export default PostsProvider
