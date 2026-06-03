import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Layers, Sparkles } from 'lucide-react';
import { tourismService } from '../services';
import type { DestinationSummary, StateInfo } from '../types';

export const StatePage = () => {
  const { code } = useParams();
  const navigate = useNavigate();
  const [state, setState] = useState<StateInfo | null>(null);
  const [destinations, setDestinations] = useState<DestinationSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStatePage = async () => {
      if (!code) return;
      setLoading(true);
      setError('');
      try {
        const data = await tourismService.getStateByCode(code);
        setState(data.state);
        setDestinations(data.destinations);
      } catch (err) {
        setError('Unable to load state information.');
      } finally {
        setLoading(false);
      }
    };
    loadStatePage();
  }, [code]);

  if (loading) {
    return <div className="rounded-3xl border border-border p-8 text-muted-foreground">Loading state page...</div>;
  }

  if (error || !state) {
    return <div className="rounded-3xl border border-destructive/20 bg-destructive/10 p-8 text-destructive">{error || 'State information not found.'}</div>;
  }

  return (
    <div className="space-y-8">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 rounded-full border border-input px-4 py-2 text-sm transition hover:border-primary/70"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">{state.type}</p>
            <h1 className="mt-2 text-3xl font-semibold">{state.name}</h1>
            <p className="mt-3 max-w-3xl text-muted-foreground">{state.description}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-3xl border border-border bg-background p-4">
              <div className="text-sm text-muted-foreground">Capital</div>
              <div className="mt-2 font-semibold">{state.capital}</div>
            </div>
            <div className="rounded-3xl border border-border bg-background p-4">
              <div className="text-sm text-muted-foreground">State Code</div>
              <div className="mt-2 font-semibold">{state.code}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <h2 className="text-xl font-semibold">Popular destinations</h2>
                <p className="text-sm text-muted-foreground">Top spots to explore in {state.name}.</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {state.popularDestinations?.map((destination) => (
                <span key={destination} className="rounded-full bg-muted px-4 py-2 text-sm text-muted-foreground">
                  {destination}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <Layers className="h-5 w-5 text-primary" />
              <div>
                <h2 className="text-xl font-semibold">Top activities</h2>
                <p className="text-sm text-muted-foreground">Experiences curated for this state.</p>
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <span className="rounded-3xl border border-border bg-background px-4 py-3">Cultural tours</span>
              <span className="rounded-3xl border border-border bg-background px-4 py-3">Nature escapes</span>
              <span className="rounded-3xl border border-border bg-background px-4 py-3">Food trails</span>
              <span className="rounded-3xl border border-border bg-background px-4 py-3">Heritage walks</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold">Plan your visit</h2>
          </div>
          <div className="mt-4 space-y-3 text-sm text-muted-foreground">
            <p>Use the Explore page to filter destinations by category and state.</p>
            <p>Each listing includes travel tips, budget estimates, and nearby attractions.</p>
            <p>Popular seasons: {state.popularDestinations?.slice(0, 3).join(', ')}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Destinations in {state.name}</h2>
          <span className="text-sm text-muted-foreground">{destinations.length} places</span>
        </div>
        <div className="grid gap-6 xl:grid-cols-3">
          {destinations.map((destination) => (
            <button
              key={destination._id}
              onClick={() => navigate(`/destinations/${destination._id}`)}
              className="group overflow-hidden rounded-3xl border border-border bg-card text-left transition hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={destination.images[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'}
                alt={destination.name}
                className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{destination.category}</span>
                </div>
                <h3 className="mt-3 text-xl font-semibold">{destination.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{destination.city}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {destination.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs uppercase tracking-wide text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
