import { useEffect } from 'react';
import { useTrip } from '../hooks/useTrip';
import { TripCard } from '../components/TripCard';
import { Card } from '../components/Card';
import { CardContent } from '../components/Card';
import { MapPin } from 'lucide-react';

export const TripsPage = () => {
  const { trips, fetchTrips, isLoading, deleteTrip } = useTrip();

  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]);

  if (isLoading) {
    return <Card><CardContent className="py-12 text-center">Loading trips...</CardContent></Card>;
  }

  if (trips.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <MapPin className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
          <p className="text-muted-foreground">No trips found. Create one to get started.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {trips.map((trip) => (
        <TripCard key={trip._id} trip={trip} onDelete={deleteTrip} />
      ))}
    </div>
  );
};

export default TripsPage;
