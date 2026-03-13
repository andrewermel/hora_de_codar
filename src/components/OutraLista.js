import React from 'react';

function OutraLista({ itens }) {
  return (
    <>
      <h2>Minha outra lista</h2>
      {itens.length > 0 ? (
        itens.map((item, index) => (
          <p key={index}>{item}</p>
        ))
      ) : (
        <p>Não há itens na lista</p>
      )}
    </>
  );
}

export default OutraLista;
