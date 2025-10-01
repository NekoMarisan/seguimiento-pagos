import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function App() {
  const [diasTrabajados, setDiasTrabajados] = useState([]);
  const [historialCobros, setHistorialCobros] = useState([]);
  const pagoPorDia = 100; 
  const pagoMedioDia = 50; 

  useEffect(() => {
    const guardadoDias = localStorage.getItem("diasTrabajados");
    const guardadoHistorial = localStorage.getItem("historialCobros");
    if (guardadoDias) setDiasTrabajados(JSON.parse(guardadoDias));
    if (guardadoHistorial) setHistorialCobros(JSON.parse(guardadoHistorial));
  }, []);

  useEffect(() => {
    localStorage.setItem("diasTrabajados", JSON.stringify(diasTrabajados));
  }, [diasTrabajados]);

  useEffect(() => {
    localStorage.setItem("historialCobros", JSON.stringify(historialCobros));
  }, [historialCobros]);

  const onSelectDay = (date) => {
    const fecha = date.toDateString();
    if (diasTrabajados.find((d) => d.fecha === fecha)) {
      alert("Este día ya está registrado.");
      return;
    }
    const tipo = window.prompt(
      'Escribe "dia" para día completo o "medio" para medio día:',
      "dia"
    );
    if (tipo !== "dia" && tipo !== "medio") {
      alert('Tipo no válido. Escribe "dia" o "medio".');
      return;
    }
    setDiasTrabajados([...diasTrabajados, { fecha, tipo }]);
  };

  const total = diasTrabajados.reduce((acc, d) => {
    return acc + (d.tipo === "dia" ? pagoPorDia : pagoMedioDia);
  }, 0);

  const resetear = () => {
    if (diasTrabajados.length === 0) {
      alert("No hay días para cobrar.");
      return;
    }
    if (window.confirm(`¿Seguro que deseas reiniciar y cobrar ${total} Bs?`)) {
      const nuevoCobro = {
        fechaCobro: new Date().toLocaleString("es-BO"),
        monto: total,
      };
      setHistorialCobros([nuevoCobro, ...historialCobros]);
      alert(`Has cobrado ${total} Bs`);
      setDiasTrabajados([]);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teaRose to-cherry p-6">
      {/* Mockup de celular */}
      <div className="w-[380px] h-[750px] bg-white rounded-[2.5rem] shadow-2xl border-4 border-gray-300 relative overflow-hidden flex flex-col">
        {/* Barra superior (cámara, señal, hora) */}
        <div className="h-6 bg-gray-200 flex items-center justify-center text-xs text-gray-600">
          📱 09:41
        </div>

        {/* Pantalla de la app */}
        <div className="flex-1 overflow-y-auto p-4 bg-gradient-to-br from-teaRose to-cherry">
          <h1 className="text-2xl font-bold text-eggplant mb-4 text-center">
            📅 Seguimiento de Pagos
          </h1>

          <div className="bg-white/80 backdrop-blur shadow-md rounded-xl p-4 mb-4 border border-cambridge">
            <Calendar onClickDay={onSelectDay} />
          </div>

          <div className="bg-white/90 shadow-md rounded-xl p-4 mb-4 border-l-4 border-cerise">
            <h2 className="text-lg font-semibold text-eggplant mb-2">
              Días seleccionados
            </h2>
            {diasTrabajados.length === 0 ? (
              <p className="text-gray-500">Aún no seleccionaste días.</p>
            ) : (
              <ul className="space-y-2">
                {diasTrabajados.map((d, i) => (
                  <li
                    key={i}
                    className="p-2 bg-teaRose rounded-md flex justify-between"
                  >
                    <span>
                      {new Date(d.fecha).toLocaleDateString("es-BO", {
                        weekday: "short",
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    <span className="font-medium text-cerise">
                      {d.tipo === "dia" ? "Día completo" : "Medio día"}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="text-center mb-4">
            <h2 className="text-xl font-bold text-cambridge">
              Total acumulado: {total} Bs
            </h2>
          </div>

          <button
            onClick={resetear}
            className="w-full px-4 py-2 bg-cerise text-white rounded-lg shadow hover:bg-eggplant transition"
          >
            💵 Cobrar / Reiniciar
          </button>

          {historialCobros.length > 0 && (
            <div className="bg-white/90 shadow-md rounded-xl p-4 mt-4 border-t-4 border-cherry">
              <h2 className="text-lg font-semibold text-eggplant mb-2">
                Historial de Cobros
              </h2>
              <ul className="space-y-2">
                {historialCobros.map((c, i) => (
                  <li
                    key={i}
                    className="p-2 bg-cherry/30 rounded-md flex justify-between"
                  >
                    <span>{c.fechaCobro}</span>
                    <span className="font-bold text-eggplant">
                      {c.monto} Bs
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Barra inferior (home button simulada) */}
        <div className="h-10 bg-gray-200 flex items-center justify-center">
          <div className="w-24 h-1.5 bg-gray-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

export default App;
