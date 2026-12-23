import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SpotlightCard from '../ui/SpotlightCard';

const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];
const WEEKDAYS = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

const Calendar = ({ holidays = [], currentYear, onYearChange }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
            Planificación del Taller
          </span>
          <h2 className="font-editorial text-4xl text-[#17211E] mt-1 m-0">
            Calendario de Festivos{' '}
            <span className="italic text-[#B85334]">{currentYear}</span>
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onYearChange(currentYear - 1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#17211E]/15 bg-white px-4 py-2 text-xs font-semibold text-[#17211E] hover:border-[#B85334] hover:text-[#B85334] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{currentYear - 1}</span>
          </button>
          <button
            type="button"
            onClick={() => onYearChange(currentYear + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#17211E]/15 bg-white px-4 py-2 text-xs font-semibold text-[#17211E] hover:border-[#B85334] hover:text-[#B85334] transition-colors"
          >
            <span>{currentYear + 1}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {MONTHS.map((month, monthIdx) => {
          const daysInMonth = new Date(currentYear, monthIdx + 1, 0).getDate();
          const firstDay = new Date(currentYear, monthIdx, 1).getDay();
          const monthHolidays = holidays.filter(
            (h) => new Date(h.date).getMonth() === monthIdx
          );

          return (
            <SpotlightCard key={month} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-editorial text-2xl text-[#17211E] m-0">{month}</h3>
                <span className="font-tech text-[10px] text-[#B85334]">
                  {String(monthIdx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {WEEKDAYS.map((w) => (
                  <span key={w} className="font-tech text-[10px] text-[#85908B] py-1">
                    {w}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {Array.from({ length: firstDay }).map((_, idx) => (
                  <span key={`empty-${idx}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                  const day = idx + 1;
                  const holiday = monthHolidays.find(
                    (h) => new Date(h.date).getDate() === day
                  );
                  return (
                    <div
                      key={day}
                      title={holiday ? holiday.name : undefined}
                      className={`py-1.5 rounded-lg text-xs font-tech transition-colors ${
                        holiday
                          ? 'bg-[#B85334] text-white font-semibold'
                          : 'text-[#394540] hover:bg-[#F3EFE6]'
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>

              {monthHolidays.length > 0 && (
                <div className="mt-4 pt-3 border-t border-[#17211E]/10 space-y-1">
                  {monthHolidays.map((h, i) => (
                    <div key={i} className="flex items-center justify-between text-[11px]">
                      <span className="text-[#963D22] font-medium truncate pr-2">
                        {h.name}
                      </span>
                      <span className="font-tech text-[#58635E] shrink-0">
                        {new Date(h.date).getDate()} {month.slice(0, 3)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </SpotlightCard>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
