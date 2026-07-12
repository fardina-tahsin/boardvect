'use client';

import { useDateStore } from '@/store/date-store';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

export default function DateSelector() {
  const { selectedDate, setSelectedDate } = useDateStore();

  const shiftDate = (days: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + days);
    
    setSelectedDate(d.toISOString().split('T')[0]);
    
  };

  return (
    <div className="flex items-center justify-between rounded-xl border border-dark-sapphire bg-glaucous-light/85 p-8 max-w-md mb-10 mt-4">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-sapphire-deep/80 p-2 border border-dark-sapphire">
          <Calendar className="h-4 w-4 text-canvas/80" />
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-sapphire-deep">Selected Date</p>
          <input
            type="date" 
            value={selectedDate} 
            onChange={e => e.target.value && setSelectedDate(e.target.value)} 
            className="w-41 bg-transparent text-sm font-bold text-sapphire-deep/60 outline-none border-none cursor-pointer scheme-dark
                      [&::-webkit-calendar-picker-indicator]:scale-135 
                      [&::-webkit-calendar-picker-indicator]:cursor-pointer
                      [&::-webkit-calendar-picker-indicator]:invert-[1]
                      [&::-webkit-calendar-picker-indicator]:opacity-100" />
        </div>
      </div>

      <div className="flex gap-2 border border-dark-sapphire rounded-4xl p-3 bg-sapphire-deep/80">
        <button onClick={() => shiftDate(-1)} className="rounded p-1 text-canvas/80 hover:bg-dark-sapphire cursor-pointer"><ChevronLeft className="h-5 w-5" /></button>
        <button onClick={() => shiftDate(1)} className="rounded p-1 text-canvas/80 hover:bg-dark-sapphire cursor-pointer"><ChevronRight className="h-5 w-5" /></button>
      </div>
    </div>
  );
}
