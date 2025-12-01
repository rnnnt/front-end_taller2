import axios from "axios"

const URL_COMMENTS = 'https://jsonplaceholder.typicode.com/comments'
const getComments = async () => {
  const response = await axios.get(URL_COMMENTS)
  // TODO: Que hacemos con estos datos
  const comments = response.data.map(c=>{
    return {
      postId: c?.postId,
      id: c?.id,
      name: c?.name,
      email: c?.email,
      body: c?.body
    }
  })
  return comments
}

export {getComments}