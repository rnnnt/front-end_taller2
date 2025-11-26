import axios from "axios"

const URL_CLOTHING = 'https://api.escuelajs.co/api/v1/products'
const getClothing = async () => {
  const response = await axios.get(URL_CLOTHING)
  // TODO: Que hacemos con estos datos
  const clothing = response.data.map(r=>{
    return {
      id: r?.id, 
      title: r?.title, 
      images: r?.images[0],
      price: r?.price
    }
  })
  return clothing
}

export {getClothing}