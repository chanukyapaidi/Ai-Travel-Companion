import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTrip } from '../hooks/useTrip';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { CardSkeleton } from '../components/Skeleton';
import { formatCurrency, formatDate } from '../utils/format';

export const Dashboard = () => {
  const { trips, isLoading, fetchTrips } = useTrip();
  const [stats, setStats] = useState({ totalTrips: 0, upcomingTrips: 0, totalBudget: 0 });

  useEffect(() => {
    fetchTrips();
  }, []);

  useEffect(() => {
    const now = new Date();
    const upcomingTrips = trips.filter((trip) => new Date(trip.startDate) > now);
    const totalBudget = trips.reduce((sum, trip) => sum + trip.budget.total, 0);

    setStats({
      totalTrips: trips.length,
      upcomingTrips: upcomingTrips.length,
      totalBudget,
    });
  }, [trips]);

  const navigate = useNavigate();

  const handleCreate = () => navigate('/trips/create');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's your travel overview</p>
        </motion.div>
        <Button className="gap-2" onClick={handleCreate}>
          <Plus className="w-5 h-5" />
          New Trip
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {isLoading ? (
          <>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0 }}
            >
              <Card>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">Total Trips</p>
                  <p className="text-3xl font-bold">{stats.totalTrips}</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">Upcoming</p>
                  <p className="text-3xl font-bold text-primary">{stats.upcomingTrips}</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">Total Budget</p>
                  <p className="text-3xl font-bold">{formatCurrency(stats.totalBudget)}</p>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </div>

      {/* Recent Trips */}
      <div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-4">Recent Trips</h2>
          {isLoading ? (
            <CardSkeleton />
          ) : trips.length === 0 ? (
            <Card>
                <CardContent className="py-12 text-center">
                <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground mb-4">No trips yet. Create your first trip!</p>
                <Button onClick={handleCreate}>Create Trip</Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {trips.slice(0, 5).map((trip, index) => (
                <motion.div
                  key={trip._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{trip.title}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {trip.destination} • {trip.days} days
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatCurrency(trip.budget.total)}</p>
                        <p className={`text-sm ${
                          trip.status === 'completed'
                            ? 'text-green-600'
                            : trip.status === 'ongoing'
                            ? 'text-blue-600'
                            : 'text-yellow-600'
                        }`}>
                          {trip.status}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
