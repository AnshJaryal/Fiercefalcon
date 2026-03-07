import React, { useState, useEffect } from 'react';
import { Calendar, Trophy, Users, Medal, Star, X, MapPin, Clock, User, Phone, Mail, ExternalLink } from 'lucide-react';
import EventModal from './EventModal';

interface Event {
  id: number;
  title: string;
  date: string;
  time?: string;
  location?: string;
  icon: JSX.Element;
  description: string;
  fullDescription: string;
  highlights: string[];
  image: string;
  category: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  registrationLink?: string;
  contactPerson: {
    name: string;
    role: string;
    phone: string;
    email: string;
  };
  prizes?: string[];
  rules?: string[];
  schedule?: {
    day: string;
    events: string[];
  }[];
}

const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [events, setEvents] = useState<Event[]>([]);
  useEffect(() => {
  loadEvents();
}, []);

const loadEvents = async () => {
  try {
    const res = await fetch("/events.json");
    const data = await res.json();
    setEvents(data);
  } catch (error) {
    console.error("Error loading events:", error);
  }
};
  
  const iconMap: any = {
  star: <Star className="w-8 h-8 text-purple-500" />,
  trophy: <Trophy className="w-8 h-8 text-yellow-500" />,
  calendar: <Calendar className="w-8 h-8 text-red-500" />,
  users: <Users className="w-8 h-8 text-blue-500" />,
  medal: <Medal className="w-8 h-8 text-green-500" />
};    //to use icons 

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
    // Scroll to top when modal opens
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'ongoing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'completed': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default: return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-4">
            Events & Tournaments
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Celebrating excellence in sports through prestigious competitions and events
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <div
              key={event.id}
              onClick={() => handleEventClick(event)}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(event.status)}`}>
                    {event.status.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {event.title}
                  </h3>
                  <div className="flex items-center text-blue-600 dark:text-blue-400 font-semibold mb-2">
                    <Calendar className="w-4 h-4 mr-2" />
                    {event.date}
                  </div>
                  {event.location && (
                    <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-2">
                      <MapPin className="w-4 h-4 mr-2" />
                      {event.location}
                    </div>
                  )}
                  <span className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-xs font-medium">
                    {event.category}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {event.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {event.highlights.slice(0, 3).map((highlight, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <User className="w-4 h-4 mr-1" />
                    {event.contactPerson.name}
                  </div>
                  <div className="text-blue-600 dark:text-blue-400 text-sm font-medium">
                    Click for details →
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <EventModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default Events;
