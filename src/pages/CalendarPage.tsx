import { motion } from 'motion/react';
import { Calendar, ChevronLeft, ChevronRight, Loader2, MapPin } from 'lucide-react';
import { useState, useMemo } from 'react';
import { useIslamicEvents, type IslamicEvent } from '../hooks/useIslamicEvents';
import { useStore } from '../lib/store';
import { PageHeader } from '../components/ui/PageHeader';

export function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const location = useStore((state) => state.location);

  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();

  const { events, loading: eventsLoading, error: eventsError } = useIslamicEvents(
    currentYear,
    currentMonth,
    location.lat,
    location.lon
  );

  const monthNames = useMemo(
    () => [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ],
    []
  );

  const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const previousMonth = () => setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1));
  const nextMonth = () => setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1));

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const today = new Date();

  const isToday = (day: number) =>
    day === today.getDate() &&
    currentDate.getMonth() === today.getMonth() &&
    currentDate.getFullYear() === today.getFullYear();

  const getEventForDate = (day: number): IslamicEvent | undefined =>
    events.find((event) => parseInt(event.day) === day);

  const daysArray = useMemo(() => {
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let day = 1; day <= daysInMonth; day++) days.push(day);
    return days;
  }, [firstDay, daysInMonth]);

  const isLocationSet = location.lat !== 0 && location.lon !== 0;

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-[#0F1B17] dark:text-[#F0F5F2] pb-28">
      <PageHeader
        title="Kalender Islami"
        subtitle="Masehi & Hijriah Terintegrasi"
        rightElement={
          <div className="size-[38px] rounded-[13px] bg-white dark:bg-card-dark border border-border-light dark:border-white/10 shadow-ns-soft flex items-center justify-center text-primary dark:text-primary-bright">
            <Calendar className="size-[18px]" />
          </div>
        }
      />

      <main className="px-4 sm:px-6 max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto space-y-4 mt-1">
        {!isLocationSet && (
          <div className="p-4 rounded-[18px] border border-gold-warm/40 bg-gold-soft dark:bg-amber-900/20 flex items-center gap-3">
            <MapPin className="size-5 text-gold-deep dark:text-gold shrink-0" />
            <div>
              <p className="text-gold-deep dark:text-gold font-bold text-xs">Lokasi belum diatur</p>
              <p className="text-[#4D5E57] dark:text-[#D1E4DC] text-[11px]">
                Atur lokasi di halaman Profil untuk melihat kalender akurat.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 space-y-4">
        {/* Dual Month Hero Card */}
        <section className="bg-grad-emerald-hero rounded-[20px] px-4 sm:px-5 py-4 text-white shadow-ns-card flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="font-display font-bold text-base sm:text-lg truncate">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <p className="text-xs text-gold font-medium mt-0.5 flex items-center gap-1.5">
              <span>Penanggalan Hijriah &amp; Hari Besar</span>
              {eventsLoading && <Loader2 className="size-3.5 animate-spin" />}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={previousMonth}
              disabled={eventsLoading}
              aria-label="Bulan sebelumnya"
              className="size-8 rounded-[10px] bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors disabled:opacity-50"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={nextMonth}
              disabled={eventsLoading}
              aria-label="Bulan berikutnya"
              className="size-8 rounded-[10px] bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors disabled:opacity-50"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </section>

        {/* Calendar Grid Card */}
        <section className="bg-white dark:bg-card-dark rounded-[22px] border border-border-light dark:border-white/10 shadow-ns-card p-4">
          <div className="grid grid-cols-7 gap-1 mb-2.5 text-center text-[11px]">
            {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((day) => (
              <div
                key={day}
                className={`font-bold ${
                  day === 'Jum' ? 'text-primary dark:text-primary-bright' : 'text-[#75857E] dark:text-[#8FB2A4]'
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {daysArray.map((day, index) => {
              if (day === null) {
                return <div key={`empty-${index}`} className="aspect-square" />;
              }
              const event = getEventForDate(day);
              const isTodayFlag = isToday(day);

              return (
                <motion.div
                  key={`day-${day}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: Math.min(index * 0.008, 0.2) }}
                  className={`relative aspect-square rounded-[12px] flex flex-col items-center justify-center transition-all ${
                    isTodayFlag
                      ? 'bg-primary text-white font-bold shadow-ns-soft'
                      : event
                        ? 'bg-gold-soft/70 dark:bg-amber-900/25 border border-gold-warm/40'
                        : 'hover:bg-surface-subtle dark:hover:bg-white/5'
                  }`}
                >
                  <span
                    className={`text-xs font-semibold ${
                      isTodayFlag ? 'text-white' : 'text-[#0F1B17] dark:text-[#F0F5F2]'
                    }`}
                  >
                    {day}
                  </span>
                  {event && !isTodayFlag && (
                    <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-gold-warm" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>
          </div>

        {/* Events List */}
        <section className="lg:col-span-5 space-y-3 pb-4">
          <h3 className="font-display font-bold text-[15px] px-0.5">
            Hari Besar &amp; Amalan Bulan Ini
          </h3>

          {eventsError && (
            <div className="p-4 rounded-[16px] border border-[#D14343]/30 bg-[#FCECEC] dark:bg-red-900/20 text-center">
              <p className="text-[#D14343] text-xs font-medium">{eventsError}</p>
            </div>
          )}

          {eventsLoading && (
            <div className="flex justify-center py-8">
              <Loader2 className="size-6 animate-spin text-primary" />
            </div>
          )}

          {!eventsLoading && !eventsError && events.length === 0 && (
            <div className="bg-white dark:bg-card-dark rounded-[18px] border border-border-light dark:border-white/10 p-6 text-center">
              <Calendar className="size-10 text-[#75857E] mx-auto mb-2 opacity-50" />
              <p className="text-[#75857E] text-xs">Tidak ada hari besar Islam tercatat di bulan ini.</p>
            </div>
          )}

          {!eventsLoading && !eventsError && events.length > 0 && (
            <div className="space-y-2.5">
              {events.map((event, index) => (
                <motion.div
                  key={`${event.gregorianDate}-${index}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white dark:bg-card-dark rounded-[16px] border border-border-light dark:border-white/10 shadow-ns-soft p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="px-2.5 py-2 rounded-[10px] bg-primary-soft dark:bg-primary/20 text-primary dark:text-primary-bright text-[11px] font-bold shrink-0">
                      {new Date(event.gregorianDate).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-[13px] text-[#0F1B17] dark:text-white line-clamp-1">
                        {event.title}
                      </h4>
                      <p className="text-[11px] text-[#75857E] dark:text-[#8FB2A4] mt-0.5 truncate">
                        {event.hijriDate}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
        </div>
      </main>
    </div>
  );
}
