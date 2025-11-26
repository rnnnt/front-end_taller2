import { Route, Routes } from 'react-router'
import HomeContainer from './containers/HomeContainer'
import ClothingContainer from './containers/ClothingContainer'
import { Menubar } from 'primereact/menubar'

function App() {
  const items = [
    {
      label: 'Home',
      url: '/',
      icon: 'pi pi-home'
    },
    {
      label: 'Clothing',
      url: '/clothing',
      icon: 'pi pi-palette'
    }
  ]

  return (
    <>
    <div>
      <Menubar model={items}></Menubar>
    </div>
    <div className="mt-4">
      <Routes>
        <Route path='/' element={<HomeContainer></HomeContainer>}></Route>
        <Route path='/clothing' element={<ClothingContainer></ClothingContainer>}></Route>
      </Routes>
    </div>
    </>
  )
}

export default App
