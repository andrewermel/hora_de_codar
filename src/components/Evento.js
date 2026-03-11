import Button from './eventos/Button';

function Evento() {
  function meuEvento() {
    console.log(`Ativando priemeiro evento`);
  }
  function segundoEvento() {
    console.log(`Ativando segundo evento`);
  }
  return (
    <div>
      <p>clique para disparar um evento?</p>
      <Button event={meuEvento} text="Primeiro Evento" />
      <Button event={segundoEvento} text="Segundo Evento" />
    </div>
  );
}

export default Evento;
