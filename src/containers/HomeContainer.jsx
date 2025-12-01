import React from 'react'
import { Card } from "primereact/card"

function HomeContainer() {
  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "70vh" }}>
      <div className="col-md-6">
        <Card className="border-0" style={{ padding: "1.5rem" }}>
          
          <h2 className="text-center mb-3" style={{ fontWeight: "500" }}>
            Página web de prendas Usadas
          </h2>

          <p className="text-center text-muted" style={{ fontSize: "0.95rem" }}>
          Esta página web esta testeada para mostrar prendas usadas junto con comentarios de dichas prendas. Extrayendo 2 API; 
            <hr />
            Una para la extracción de las prendas que se encuentra por platzi:
            <br />
            <a className='text-muted' href="https://fakeapi.platzi.com/en/rest/products/">Platzi Fake Store API</a>
            <hr />
            Y la otra API de JSONPlaceholder para extraer los comentarios:
            <br />
            <a className='text-muted' href="https://jsonplaceholder.typicode.com/comments">JSONPlaceholder - Comments</a>
          </p>
          
          <p></p>
          

          <div className="text-center mt-4">
            <span className="text-secondary" style={{ fontSize: "0.9rem" }}>
              Integrante:
            </span>
            <p className="m-0" style={{ fontWeight: "500", fontSize: "1.05rem" }}>
              Renato Ortiz
            </p>
          </div>

        </Card>
      </div>
    </div>
  )
}

export default HomeContainer
