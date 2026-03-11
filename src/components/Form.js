import React, { useState } from 'react';

export default function Form() {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [events, setEvents] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setEvents(prev => [
      ...prev,
      { id: Date.now(), title: title.trim(), date },
    ]);
    setTitle('');
    setDate('');
  }

  return (
    <div className="form-container">
      <h2>Adicionar Evento</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome:</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Nome do evento"
          />
        </div>

        <div>
          <label>Data:</label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>

        <button type="submit">Adicionar</button>
      </form>

      {events.length > 0 && (
        <div className="events-list">
          <h3>Eventos adicionados</h3>
          <ul>
            {events.map(ev => (
              <li key={ev.id}>
                {ev.title} {ev.date ? `- ${ev.date}` : ''}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
