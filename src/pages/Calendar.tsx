import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiCalendar, FiClock, FiAlertCircle } from 'react-icons/fi';
import { useApplications } from '../hooks/useApplications';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, isToday, addMonths, subMonths } from 'date-fns';

const Calendar = () => {
  const { applications } = useApplications();
  const [currentDate, setCurrentDate] = useState(new Date());

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

    return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  }, [currentDate]);

  const events = useMemo(() => {
    const interviewEvents = applications
      .filter(app => app.interviewDate && !app.isArchived)
      .map(app => ({
        id: app.id,
        date: new Date(app.interviewDate!),
        type: 'interview' as const,
        title: `Interview: ${app.company}`,
        subtitle: app.role,
        application: app,
      }));

    const deadlineEvents = applications
      .filter(app => app.deadline && !app.isArchived)
      .map(app => ({
        id: app.id,
        date: new Date(app.deadline!),
        type: 'deadline' as const,
        title: `Deadline: ${app.company}`,
        subtitle: app.role,
        application: app,
      }));

    return [...interviewEvents, ...deadlineEvents].sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [applications]);

  const upcomingEvents = useMemo(() => {
    const now = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);

    return events.filter(event => event.date >= now && event.date <= thirtyDaysFromNow).slice(0, 10);
  }, [events]);

  const getEventsForDay = (date: Date) => {
    return events.filter(event => isSameDay(event.date, date));
  };

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const goToToday = () => setCurrentDate(new Date());

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Calendar
        </h1>
        <button
          onClick={goToToday}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Today
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={prevMonth}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-400"
            >
              <FiChevronLeft className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {format(currentDate, 'MMMM yyyy')}
            </h2>
            <button
              onClick={nextMonth}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-400"
            >
              <FiChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekDays.map(day => (
              <div key={day} className="text-center text-sm font-medium text-gray-600 dark:text-gray-400 py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((date, index) => {
              const dayEvents = getEventsForDay(date);
              const isCurrentMonth = isSameMonth(date, currentDate);
              const isDayToday = isToday(date);

              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className={`
                    min-h-[80px] p-1 rounded-lg border transition-colors cursor-pointer
                    ${isCurrentMonth 
                      ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700' 
                      : 'bg-gray-50 dark:bg-gray-900/50 border-gray-100 dark:border-gray-800 opacity-50'
                    }
                    ${isDayToday ? 'ring-2 ring-primary-500' : ''}
                  `}
                >
                  <span className={`
                    text-sm font-medium
                    ${isDayToday ? 'text-primary-600 dark:text-primary-400' : 'text-gray-900 dark:text-white'}
                  `}>
                    {format(date, 'd')}
                  </span>
                  <div className="mt-1 space-y-1">
                    {dayEvents.slice(0, 2).map(event => (
                      <div
                        key={event.id}
                        className={`
                          text-xs px-1 py-0.5 rounded truncate
                          ${event.type === 'interview'
                            ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                            : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                          }
                        `}
                      >
                        {event.type === 'interview' ? '🎤' : '⏰'} {event.application.company}
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        +{dayEvents.length - 2} more
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Upcoming Events
          </h3>
          {upcomingEvents.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">
              No upcoming events
            </p>
          ) : (
            <div className="space-y-3">
              {upcomingEvents.map(event => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`p-3 rounded-lg border-l-4 ${
                    event.type === 'interview'
                      ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-500'
                      : 'bg-red-50 dark:bg-red-900/20 border-red-500'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${
                      event.type === 'interview'
                        ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300'
                        : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300'
                    }`}>
                      {event.type === 'interview' ? (
                        <FiCalendar className="h-4 w-4" />
                      ) : (
                        <FiClock className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-white text-sm">
                        {event.application.company}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {event.application.role}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        {format(event.date, 'MMM d, yyyy')}
                      </p>
                      <StatusBadge status={event.application.status} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* All Events List */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          All Scheduled Events
        </h3>
        {events.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            No scheduled events
          </p>
        ) : (
          <div className="space-y-3">
            {events.map(event => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className={`p-3 rounded-lg ${
                  event.type === 'interview'
                    ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300'
                }`}>
                  {event.type === 'interview' ? (
                    <FiCalendar className="h-6 w-6" />
                  ) : (
                    <FiClock className="h-6 w-6" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-gray-900 dark:text-white">
                      {event.application.company}
                    </p>
                    {event.type === 'deadline' && (
                      <FiAlertCircle className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {event.application.role}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                    {format(event.date, 'MMMM d, yyyy')}
                  </p>
                </div>
                <div className="text-right">
                  <StatusBadge status={event.application.status} />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {event.type === 'interview' ? 'Interview' : 'Deadline'}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </Card>
    </motion.div>
  );
};

export default Calendar;
