import React from 'react';
import { DataScroller } from 'primereact/datascroller';
import { Image } from 'primereact/image';
import { Panel } from 'primereact/panel';
import { Button } from 'primereact/button';

function ClothingTable({ clothing, onViewComments }) {
  const itemTemplate = (c) => {
    return (
      <Panel header={c.title}>
        <div className="row">
          <div className="col">
            <Image src={c.images} alt={c.title} width="100px" />
          </div>
          <div className="col align-items-center">
            <div className="row m-3">
              <Button
              icon="pi pi-comments"
              label="Ver comentarios"
              onClick={() => onViewComments(c)}
            />
            </div>
            <div className="row">
              <span>${c.price}</span>
            </div>
          </div>
        </div>
      </Panel>
    );
  };

  return (
    <DataScroller
      value={clothing}
      itemTemplate={itemTemplate}
      rows={5}
      inline
      scrollHeight="500px"
      header="Prendas disponibles"
    />
  );
}

export default ClothingTable;
