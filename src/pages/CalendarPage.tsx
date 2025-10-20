import { motion } from 'motion/react';
import { Card } from '../components/ui/card';
import { Calendar, ChevronLeft, ChevronRight, Loader2, MapPin } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useIslamicEvents } from '../hooks/useIslamicEvents';
import { useStore } from '../lib/store';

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

  const monthNames = useMemo(() => [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ], []);

  const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const previousMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1));
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const today = new Date();

  const isToday = (day: number) => (
    day === today.getDate() &&
    currentDate.getMonth() === today.getMonth() &&
    currentDate.getFullYear() === today.getFullYear()
  );

  const getEventForDate = (day: number): IslamicEvent | undefined => {
    return events.find(event => parseInt(event.day) === day);
  };
  
  const daysArray = useMemo(() => {
    const days = [];
    // Empty days for calendar alignment
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    // Actual days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    return days;
  }, [firstDay, daysInMonth]);

  // Check if location is set
  const isLocationSet = location.lat !== 0 && location.lon !== 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white dark:from-teal-950/20 dark:to-background pb-20">
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 dark:from-teal-700 dark:to-emerald-700 text-white px-6 pt-12 pb-8">
        <div className="container mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Kalender Islami</h1>
          <p className="opacity-90">Hari Besar & Penanggalan Dinamis</p>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-4">
        {/* Location Warning */}
        {!isLocationSet && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4"
          >
            <Card className="p-4 border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
              <div className="flex items-center gap-3">
                <MapPin className="size-5 text-amber-600" />
                <div>
                  <p className="text-amber-800 dark:text-amber-300 font-medium">
                    Lokasi belum diatur
                  </p>
                  <p className="text-amber-600 dark:text-amber-400 text-sm">
                    Atur lokasi di halaman Menu untuk melihat kalender yang akurat
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        <Card className="p-4 md:p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={previousMonth}
              disabled={eventsLoading}
            >
              <ChevronLeft className="size-5" />
            </Button>
            
            <h2 className="text-center text-lg md:text-xl font-semibold">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              {eventsLoading && <Loader2 className="size-4 animate-spin inline ml-2" />}
            </h2>
            
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={nextMonth}
              disabled={eventsLoading}
            >
              <ChevronRight className="size-5" />
            </Button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 md:gap-2 mb-2 text-center text-muted-foreground text-sm">
            {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(day => (
              <div key={day} className="font-medium">{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 md:gap-2">
            {daysArray.map((day, index) => {
              if (day === null) {
                return <div key={`empty-${index}`} className="aspect-square" />;
              }
              
              const event = getEventForDate(day);
              const isTodayFlag = isToday(day);
              
              return (
                <motion.div
                  key={`day-${day}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.01 }}
                  className={`relative aspect-square rounded-lg p-2 text-center cursor-pointer transition-all flex flex-col items-center justify-center
                    ${isTodayFlag 
                      ? 'bg-teal-600 text-white font-bold shadow-lg' 
                      : event 
                        ? 'bg-amber-100 dark:bg-amber-900 border border-amber-300 dark:border-amber-700' 
                        : 'bg-muted/30 hover:bg-muted/50'
                    }`}
                >
                  <span className={`text-sm font-medium ${isTodayFlag ? 'text-white' : 'text-foreground'}`}>
                    {day}
                  </span>
                  
                  {/* Event indicator */}
                  {event && (
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2">
                      <div className="size-1.5 rounded-full bg-amber-500" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </Card>

        {/* Events List */}
        <div className="space-y-3 pb-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="size-5 text-teal-600" />
            <h3 className="text-lg font-semibold">Hari Besar Islam Bulan Ini</h3>
          </div>
          
          {/* Error State */}
          {eventsError && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Card className="p-4 border-destructive/20 bg-destructive/5">
                <p className="text-destructive text-sm text-center">{eventsError}</p>
              </Card>
            </motion.div>
          )}
          
          {/* Loading State */}
          {eventsLoading && (
            <div className="flex justify-center py-8">
              <Loader2 className="size-6 animate-spin text-teal-600" />
            </div>
          )}
          
          {/* Empty State */}
          {!eventsLoading && !eventsError && events.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Card className="p-6 text-center">
                <Calendar className="size-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">Tidak ada hari besar Islam di bulan ini.</p>
              </Card>
            </motion.div>
          )}
          
          {/* Events List */}
          {!eventsLoading && !eventsError && events.length > 0 && (
            <div className="space-y-3">
              {events.map((event, index) => (
                <motion.div 
                  key={`${event.gregorianDate}-${index}`} 
                  initial={{ opacity: 0, x: -20 }} 
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <h4 className="font-semibold text-teal-700 dark:text-teal-300 line-clamp-2">
                          {event.title}
                        </h4>
                        <p className="text-muted-foreground text-sm mt-1">
                          {event.hijriDate}
                        </p>
                      </div>
                      <Badge variant="secondary" className="shrink-0">
                        {new Date(event.gregorianDate).toLocaleDateString('id-ID', { 
                          day: 'numeric', 
                          month: 'short' 
                        })}
                      </Badge>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}