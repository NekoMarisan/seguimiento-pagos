import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

function App() {
  const [diasTrabajados, setDiasTrabajados] = useState([]);
  const [historialCobros, setHistorialCobros] = useState([]);
  const pagoPorDia = 100; // Bs por día completo
  const pagoMedioDia = 50; // Bs por medio día

  // Cargar historial guardado al iniciar
  useEffect(() => {
    const guardadoDias = localStorage.getItem('diasTrabajados');
    const guardadoHistorial = localStorage.getItem('historialCobros');
    if (guardadoDias) setDiasTrabajados(JSON.parse(guardadoDias));
    if (guardadoHistorial) setHistorialCobros(JSON.parse(guardadoHistorial));
  }, []);

  // Guardar cada cambio en localStorage
  useEffect(() => {
    localStorage.setItem('diasTrabajados', JSON.stringify(diasTrabajados));
  }, [diasTrabajados]);

  useEffect(() => {
    localStorage.setItem('historialCobros', JSON.stringify(historialCobros));
  }, [historialCobros]);

  const onSelectDay = (date) => {
    const fecha = date.toDateString();

    // Verificar si ya existe
    if (diasTrabajados.find((d) => d.fecha === fecha)) {
      alert('Este día ya está registrado.');
      return;
    }

    // Preguntar tipo de jornada
    const tipo = window.prompt(
      'Escribe "dia" para día completo o "medio" para medio día:',
      'dia'
    );

    if (tipo !== 'dia' && tipo !== 'medio') {
      alert('Tipo no válido. Escribe "dia" o "medio".');
      return;
    }

    setDiasTrabajados([...diasTrabajados, { fecha, tipo }]);
  };

  // Calcular total acumulado
  const total = diasTrabajados.reduce((acc, d) => {
    return acc + (d.tipo === 'dia' ? pagoPorDia : pagoMedioDia);
  }, 0);

  const resetear = () => {
    if (diasTrabajados.length === 0) {
      alert('No hay días para cobrar.');
      return;
    }

    if (window.confirm(`¿Seguro que deseas reiniciar y cobrar ${total} Bs?`)) {
      const nuevoCobro = {
        fechaCobro: new Date().toLocaleString('es-BO'),
        monto: total,
      };
      setHistorialCobros([nuevoCobro, ...historialCobros]); // nuevo arriba
      alert(`Has cobrado ${total} Bs`);
      setDiasTrabajados([]);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Seguimiento de Pagos</h1>
      <Calendar onClickDay={onSelectDay} />

      <h2>Días seleccionados:</h2>
      <ul>
        {diasTrabajados.map((d, i) => (
          <li key={i}>
            {new Date(d.fecha).toLocaleDateString('es-BO', {
              weekday: 'short',
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            })}{' '}
            - {d.tipo === 'dia' ? 'Día completo' : 'Medio día'}
          </li>
        ))}
      </ul>

      <h2>Total acumulado: {total} Bs</h2>
      <button onClick={resetear}>Cobrar / Reiniciar</button>

      {historialCobros.length > 0 && (
        <>
          <h2>Historial de Cobros</h2>
          <ul>
            {historialCobros.map((c, i) => (
              <li key={i}>
                {c.fechaCobro} — {c.monto} Bs
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;
