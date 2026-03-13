import { useParams, Link } from 'react-router';
import { Mail, Phone, Calendar, Star, ArrowLeft, Edit } from 'lucide-react';
import { clients, appointments } from '../data/mockData';
import { format, parseISO } from 'date-fns';

export function ClientProfile() {
  const { clientId } = useParams();
  const client = clients.find(c => c.id === clientId);

  if (!client) {
    return (
      <div className="p-6 md:p-8">
        <div className="text-center py-12">
          <p className="text-gray-500">Client not found</p>
          <Link to="/clients" className="text-blue-600 hover:underline mt-2 inline-block">
            Back to Clients
          </Link>
        </div>
      </div>
    );
  }

  const clientAppointments = appointments
    .filter(apt => apt.clientId === clientId)
    .sort((a, b) => {
      if (b.date === a.date) {
        return b.time.localeCompare(a.time);
      }
      return b.date.localeCompare(a.date);
    });

  return (
    <div className="p-6 md:p-8">
      {/* Back Button */}
      <Link
        to="/clients"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Clients
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Client Info Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col items-center text-center">
              <img
                src={client.photo}
                alt={client.name}
                className="w-32 h-32 rounded-full object-cover mb-4"
              />
              <h1 className="text-2xl font-bold text-gray-900">{client.name}</h1>
              <div className="flex items-center gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3 text-gray-600">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm break-all">{client.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">{client.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Calendar className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">
                  Last visit: {new Date(client.lastVisit).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{client.totalVisits}</p>
                  <p className="text-sm text-gray-600">Total Visits</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {clientAppointments.filter(apt => apt.status === 'scheduled').length}
                  </p>
                  <p className="text-sm text-gray-600">Upcoming</p>
                </div>
              </div>
            </div>

            <button className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        </div>

        {/* Appointments and Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Preferred Services */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Preferred Services</h2>
            <div className="flex flex-wrap gap-2">
              {client.preferredServices.map((service, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Notes</h2>
            <p className="text-gray-700">{client.notes}</p>
          </div>

          {/* Appointment History */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Appointment History</h2>
            <div className="space-y-3">
              {clientAppointments.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No appointments found</p>
              ) : (
                clientAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className={`p-4 rounded-lg border ${
                      apt.status === 'completed'
                        ? 'bg-gray-50 border-gray-200'
                        : apt.status === 'cancelled'
                        ? 'bg-red-50 border-red-200'
                        : 'bg-blue-50 border-blue-200'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <p className="font-semibold text-gray-900">
                            {format(parseISO(apt.date), 'MMM d, yyyy')}
                          </p>
                          <span className="text-sm text-gray-600">{apt.time}</span>
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              apt.status === 'completed'
                                ? 'bg-green-100 text-green-700'
                                : apt.status === 'cancelled'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {apt.status}
                          </span>
                        </div>
                        <p className="text-gray-700">{apt.service}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span>Stylist: {apt.stylist}</span>
                          <span>{apt.duration} minutes</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
