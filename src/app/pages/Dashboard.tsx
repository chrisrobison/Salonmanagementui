import { Calendar, Users, Clock, TrendingUp } from 'lucide-react';
import { appointments, clients } from '../data/mockData';
import { format, parseISO } from 'date-fns';

export function Dashboard() {
  const today = format(new Date(), 'yyyy-MM-dd');
  const todayAppointments = appointments.filter(apt => apt.date === today);
  const upcomingAppointments = appointments
    .filter(apt => apt.status === 'scheduled' && apt.date >= today)
    .sort((a, b) => {
      if (a.date === b.date) {
        return a.time.localeCompare(b.time);
      }
      return a.date.localeCompare(b.date);
    })
    .slice(0, 5);

  const stats = [
    {
      name: 'Today\'s Appointments',
      value: todayAppointments.length.toString(),
      icon: Calendar,
      color: 'bg-blue-500'
    },
    {
      name: 'Total Clients',
      value: clients.length.toString(),
      icon: Users,
      color: 'bg-green-500'
    },
    {
      name: 'This Week',
      value: appointments.filter(apt => apt.status === 'scheduled').length.toString(),
      icon: Clock,
      color: 'bg-purple-500'
    },
    {
      name: 'Revenue Growth',
      value: '+12%',
      icon: TrendingUp,
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Today's Schedule</h2>
            <p className="text-sm text-gray-600 mt-1">{format(new Date(), 'EEEE, MMMM d, yyyy')}</p>
          </div>
          <div className="p-6">
            {todayAppointments.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No appointments scheduled for today</p>
            ) : (
              <div className="space-y-4">
                {todayAppointments.map((apt) => (
                  <div key={apt.id} className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0 w-16 text-center">
                      <p className="text-sm font-semibold text-gray-900">{apt.time}</p>
                    </div>
                    <div className="ml-4 flex-1">
                      <p className="font-medium text-gray-900">{apt.clientName}</p>
                      <p className="text-sm text-gray-600">{apt.service}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{apt.stylist}</p>
                      <p className="text-xs text-gray-500">{apt.duration} min</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Upcoming Appointments</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {upcomingAppointments.map((apt) => (
                <div key={apt.id} className="flex items-start p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-20 text-center">
                    <p className="text-xs text-gray-600">{format(parseISO(apt.date), 'MMM d')}</p>
                    <p className="text-sm font-semibold text-gray-900">{apt.time}</p>
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="font-medium text-gray-900">{apt.clientName}</p>
                    <p className="text-sm text-gray-600">{apt.service}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Clients */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 lg:col-span-2">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Clients</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {clients.slice(0, 6).map((client) => (
                <div key={client.id} className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <img
                    src={client.photo}
                    alt={client.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="ml-4 flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{client.name}</p>
                    <p className="text-sm text-gray-600">
                      {client.totalVisits} visits
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
