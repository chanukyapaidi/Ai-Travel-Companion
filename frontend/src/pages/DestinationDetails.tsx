import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Compass, Heart } from 'lucide-react';
import { tourismService } from '../services';
import type { DestinationInfo } from '../types';

export const DestinationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [destination, setDestination] = useState<DestinationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDestination = async () => {
      if (!id) return;
      setLoading(true);
      setError('');
      try {
        const data = await tourismService.getDestinationById(id);
        setDestination(data);
      } catch (err) {
        setError('Unable to load destination details.');
      } finally {
        setLoading(false);
      }
    };

    loadDestination();
  }, [id]);

  if (loading) {
    return <div className="rounded-3xl border border-border p-8 text-muted-foreground">Loading destination...</div>;
  }

  if (error || !destination) {
    return <div className="rounded-3xl border border-destructive/20 bg-destructive/10 p-8 text-destructive">{error || 'Destination not found.'}</div>;
  }

  const mapSrc = destination.latitude && destination.longitude
    ? `https://www.google.com/maps?q=${destination.latitude},${destination.longitude}&z=12&output=embed`
    : undefined;

  return (
    <div className="space-y-8">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 rounded-full border border-input px-4 py-2 text-sm transition hover:border-primary/70"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
        <div className="space-y-6">
          <div className="overflow-hidden rounded-3xl bg-muted shadow-sm">
            <img
              src={destination.images[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'}
              alt={destination.name}
              className="h-[420px] w-full object-cover"
            />
          </div>
          <div className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-sm">
            <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{destination.category}</span>
              <span className="rounded-full bg-muted px-3 py-1">{destination.city}</span>
              <span className="rounded-full bg-muted px-3 py-1">{destination.state}</span>
            </div>
            <h1 className="text-3xl font-semibold">{destination.name}</h1>
            <p className="text-base leading-7 text-muted-foreground">{destination.description}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-background p-4">
                <h3 className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Best time</h3>
                <p className="mt-2 font-medium">{destination.bestTimeToVisit.join(', ')}</p>
              </div>
              <div className="rounded-3xl bg-background p-4">
                <h3 className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Budget</h3>
                <p className="mt-2 font-medium">{destination.budgetRange}</p>
              </div>
            </div>
          </div>

          <section className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Attractions</h2>
              </div>
              <div className="space-y-4">
                {destination.attractions.map((item) => (
                  <div key={item.name} className="rounded-3xl border border-border p-4">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <div className="mt-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">{item.type}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <Heart className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Famous foods</h2>
              </div>
              <ul className="grid gap-3">
                {destination.famousFoods.map((food) => (
                  <li key={food} className="rounded-3xl border border-border p-4 text-sm">{food}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <Compass className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Travel tips</h2>
            </div>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm text-muted-foreground">
              {destination.travelTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Nearby attractions</h2>
            <div className="mt-4 grid gap-3">
              {destination.nearbyAttractions.map((item) => (
                <div key={item} className="rounded-3xl border border-border p-4 text-sm">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Map</h2>
            {mapSrc ? (
              <div className="mt-4 overflow-hidden rounded-3xl border border-border">
                <iframe
                  title="Google Map"
                  src={mapSrc}
                  width="100%"
                  height="320"
                  loading="lazy"
                  className="border-0"
                />
              </div>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground">Map coordinates are unavailable for this destination.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
