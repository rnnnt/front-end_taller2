import React, { useState } from 'react'
import { PostsContext } from './context'
import { getPosts } from '../services/PostsService'

function PostsProvider({children}) {
  
  const [posts, setPosts] = useState([])
  const laodPosts = async () => {
    const result = await getPosts()
  }
  const globalState = {posts, laodPosts}

  return (
    <PostsContext.Provider value={globalState}>{children}</PostsContext.Provider>
  )
}

export default PostsProvider
