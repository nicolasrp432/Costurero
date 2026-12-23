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
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#C8A252]">
            Planificación del Taller
          </span>
          <h2 className="font-editorial text-4xl text-[#F4EFE6] mt-1 m-0">
            Calendario de Festivos <span className="italic text-[#E2C686]">{currentYear}</span>
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onYearChange(currentYear - 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A252]/30 bg-[#161411] px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#F4EFE6] hover:border-[#E2C686] hover:text-[#E2C686] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{currentYear - 1}</span>
          </button>
          <button
            type="button"
            onClick={() => onYearChange(currentYear + 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A252]/30 bg-[#161411] px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#F4EFE6] hover:border-[#E2C686] hover:text-[#E2C686] transition-colors"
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
                <h3 className="font-editorial text-2xl text-[#E2C686] m-0">{month}</h3>
                <span className="font-tech text-[10px] text-[#A39A8B]">
                  {String(monthIdx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {WEEKDAYS.map((w) => (
                  <span key={w} className="font-tech text-[10px] text-[#7D7568] py-1">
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
                          ? 'bg-[#7A1E2C] text-[#F4EFE6] border border-[#C8A252]/40 font-semibold'
                          : 'text-[#C9C1B4] hover:bg-[#C8A252]/10'
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>

              {monthHolidays.length > 0 && (
                <div className="mt-4 pt-3 border-t border-[#C8A252]/15 space-y-1">
                  {monthHolidays.map((h, i) => (
                    <div key={i} className="flex items-center justify-between text-[11px]">
                      <span className="text-[#E2C686] truncate pr-2">{h.name}</span>
                      <span className="font-tech text-[#A39A8B] shrink-0">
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
