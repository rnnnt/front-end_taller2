import React from 'react'
import { DataScroller } from 'primereact/datascroller'
import { Image } from 'primereact/image'
import { Panel } from 'primereact/panel'

function ClothingTable({clothing}) {
  const itemTemplate = (c) => {
    return <Panel header={c.title}>
      <div className="row">
        <div className="col">
          <Image src={c.images} aria-label={c.title} width='100px'></Image>
        </div>
        <div className="col">
          <p>Price: {c.price}</p>
        </div>
      </div>
    </Panel>
  }

  return (
    <>
      <DataScroller value={clothing} itemTemplate={itemTemplate} rows={5} inline scrollHeight="500px" header="Scroll Down to Load More" />
    </>
  )
}

export default ClothingTable
