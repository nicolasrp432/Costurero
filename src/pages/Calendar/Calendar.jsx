import React, { useState, useEffect } from 'react';
import { getHolidays } from '../../services/holidayService';
import Calendar from '../../components/Calendar/Calendar';
import PageHero from '../../components/ui/PageHero';

const CalendarPage = () => {
  const [holidays, setHolidays] = useState([]);
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHolidays = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getHolidays(currentYear);
        setHolidays(data);
      } catch (err) {
        setError(err.message || 'Error al cargar los días festivos');
      } finally {
        setLoading(false);
      }
    };
    fetchHolidays();
  }, [currentYear]);

  return (
    <div className="bg-[#FBF9F5] text-[#17211E] min-h-screen">
      <PageHero
        kicker="Horario & Festivos"
        title="Calendario"
        accent="del Taller"
        subtitle="Consulta los días festivos anuales para planificar tus entregas, arreglos urgentes y citas en Basauri."
        backgroundImage="/images/story/scene_01_chalk.jpg"
      />

      {loading ? (
        <div className="py-24 text-center font-tech text-xs uppercase tracking-[0.22em] text-[#B85334]">
          Cargando calendario...
        </div>
      ) : error ? (
        <div className="py-24 text-center px-5">
          <p className="text-red-600 text-sm mb-4">{error}</p>
          <button
            type="button"
            onClick={() => setCurrentYear((y) => y)}
            className="rounded-xl border border-[#B85334] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#B85334]"
          >
            Reintentar
          </button>
        </div>
      ) : (
        <Calendar
          holidays={holidays}
          currentYear={currentYear}
          onYearChange={setCurrentYear}
        />
      )}
    </div>
  );
};

export default CalendarPage;
