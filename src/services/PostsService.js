import axios from "axios"

const URL_POSTS = 'https://jsonplaceholder.typicode.com/posts'
const getPosts = async () => {
  const response = await axios.get(URL_POSTS)
  // TODO: Que hacemos con estos datos
  debugger
}

export {getPosts}