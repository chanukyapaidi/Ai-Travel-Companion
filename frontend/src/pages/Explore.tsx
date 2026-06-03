import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Sparkles, Compass, Globe, Mountain, Sunset, Leaf } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/Card';
import { Input } from '../components/Input';
import { tourismService } from '../services';
import type { DestinationSummary, StateInfo } from '../types';

const categories = [
  { label: 'Beaches', value: 'beach', icon: Globe },
  { label: 'Hill Stations', value: 'hill station', icon: Mountain },
  { label: 'Wildlife', value: 'wildlife', icon: Leaf },
  { label: 'Adventure', value: 'adventure', icon: Compass },
  { label: 'Heritage', value: 'heritage', icon: Sunset },
  { label: 'Culture', value: 'culture', icon: Globe },
  { label: 'Spiritual', value: 'spiritual', icon: Leaf },
];

const smartSearches = ['beaches in india', 'hill stations', 'honeymoon destinations', 'adventure trips', 'wildlife destinations'];

export const Explore = () => {
  const navigate = useNavigate();
  const [states, setStates] = useState<StateInfo[]>([]);
  const [destinations, setDestinations] = useState<DestinationSummary[]>([]);
  const [search, setSearch] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchStates = async () => {
    try {
      const data = await tourismService.getStates();
      setStates(data);
    } catch (err) {
      setError('Unable to load states.');
    }
  };

  const fetchDestinations = async () => {
    setLoading(true);
    setError('');
    try {
      if (search || selectedState || selectedCategory) {
        const results = await tourismService.searchDestinations(search, selectedState, selectedCategory);
        setDestinations(results);
      } else {
        const results = await tourismService.getDestinations();
        setDestinations(results);
      }
    } catch (err) {
      setError('Unable to load destinations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStates();
    fetchDestinations();
  }, []);

  useEffect(() => {
    fetchDestinations();
  }, [search, selectedState, selectedCategory]);

  const displayedDestinations = useMemo(() => {
    if (selectedState || selectedCategory || search) {
      return destinations;
    }
    return destinations.slice(0, 12);
  }, [destinations, selectedState, selectedCategory, search]);

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <Card className="space-y-6">
          <CardHeader>
            <CardTitle>Discover India Tourism</CardTitle>
            <CardDescription>Search by state, category, or travel style and explore top Indian destinations.</CardDescription>
          </CardHeader>

          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-full border border-input bg-background px-4 py-3 shadow-sm">
              <Search className="w-5 h-5 text-muted-foreground" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search destinations, states, beaches..."
                className="border-0 p-0 focus:ring-0"
              />
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {smartSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => {
                    setSearch(term);
                    setSelectedState('');
                    setSelectedCategory('');
                  }}
                  className="rounded-2xl border border-input px-4 py-3 text-left transition hover:border-primary/70 hover:bg-primary/5"
                >
                  <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Smart Search</div>
                  <div className="mt-1 font-medium">{term}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Browse by category</h2>
              <span className="text-sm text-muted-foreground">Tap a tag</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => {
                const Icon = category.icon;
                const active = selectedCategory === category.value;
                return (
                  <button
                    key={category.value}
                    onClick={() => setSelectedCategory(active ? '' : category.value)}
                    className={`flex items-center gap-3 rounded-2xl border px-4 py-4 text-left transition ${
                      active ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/70'
                    }`}
                  >
                    <span className="rounded-full bg-primary/10 p-2 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-medium">{category.label}</div>
                      <div className="text-sm text-muted-foreground">{category.value}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Browse by state</h2>
              <p className="text-sm text-muted-foreground">Explore a state page or filter destinations by state.</p>
            </div>
          </div>

          <div className="grid gap-2">
            {states.slice(0, 12).map((state) => (
              <button
                key={state.code}
                onClick={() => {
                  setSelectedState(state.name);
                  setSearch('');
                  setSelectedCategory('');
                }}
                className={`rounded-2xl border px-4 py-3 text-left transition ${
                  selectedState === state.name ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="font-medium">{state.name}</div>
                    <div className="text-sm text-muted-foreground">{state.type}</div>
                  </div>
                  <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{state.code}</div>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={() => navigate(`/states/${states[0]?.code || 'DL'}`)}
            className="w-full rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
          >
            View featured state
          </button>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Destinations</h2>
            <p className="text-sm text-muted-foreground">Showing top picks from India tourism.</p>
          </div>
          <span className="text-sm text-muted-foreground">{displayedDestinations.length} results</span>
        </div>

        {error ? (
          <div className="rounded-2xl border border-destructive/20 bg-destructive/10 p-6 text-destructive">{error}</div>
        ) : null}

        {loading ? (
          <div className="rounded-2xl border border-border p-6 text-muted-foreground">Loading destinations…</div>
        ) : (
          <div className="grid gap-6 xl:grid-cols-3">
            {displayedDestinations.map((destination) => (
              <Card
                key={destination._id}
                className="cursor-pointer hover:-translate-y-1 hover:shadow-lg transition"
                onClick={() => navigate(`/destinations/${destination._id}`)}
              >
                <div className="relative overflow-hidden rounded-3xl bg-muted">
                  <img
                    src={destination.images[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'}
                    alt={destination.name}
                    className="h-48 w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>
                <CardContent className="space-y-4 pt-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                    <Sparkles className="h-4 w-4" />
                    <span>{destination.category}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{destination.name}</h3>
                    <p className="text-sm text-muted-foreground">{destination.city}, {destination.state}</p>
                  </div>
                  <p className="line-clamp-3 text-sm text-muted-foreground">{destination.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {destination.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs uppercase tracking-wide text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
