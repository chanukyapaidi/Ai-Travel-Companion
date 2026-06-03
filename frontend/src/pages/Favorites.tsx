import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Heart, MapPin, Trash2 } from 'lucide-react';
import { favoriteService } from '../services';
import { Button } from '../components/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Input } from '../components/Input';
import { Favorite } from '../types';

const initialFavoriteForm = {
  destination: '',
  type: 'destination',
  name: '',
  address: '',
  bookingUrl: '',
  rating: '',
};

export const Favorites = () => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [formValues, setFormValues] = useState(initialFavoriteForm);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const items = await favoriteService.getFavorites();
      setFavorites(items);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    try {
      await favoriteService.addFavorite({
        destination: formValues.destination,
        type: formValues.type as Favorite['type'],
        name: formValues.name,
        address: formValues.address,
        bookingUrl: formValues.bookingUrl,
        rating: formValues.rating ? Number(formValues.rating) : undefined,
        visited: false,
      });
      setFormValues(initialFavoriteForm);
      await fetchFavorites();
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (favoriteId: string) => {
    setLoading(true);
    try {
      await favoriteService.removeFavorite(favoriteId);
      setFavorites((prev) => prev.filter((item) => item._id !== favoriteId));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Favorites</h1>
          <p className="text-muted-foreground">Save attractions, restaurants, and destinations for your next trip.</p>
        </div>
        <Button className="gap-2">
          <Heart className="w-4 h-4" /> New favorite
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add a favorite place</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
            <Input
              label="Destination"
              name="destination"
              value={formValues.destination}
              onChange={handleChange}
              placeholder="Paris"
            />
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Type</label>
              <select
                name="type"
                value={formValues.type}
                onChange={handleChange}
                className="w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="destination">Destination</option>
                <option value="restaurant">Restaurant</option>
                <option value="accommodation">Accommodation</option>
                <option value="attraction">Attraction</option>
              </select>
            </div>
            <Input
              label="Name"
              name="name"
              value={formValues.name}
              onChange={handleChange}
              placeholder="Favorite cafe"
            />
            <Input
              label="Address"
              name="address"
              value={formValues.address}
              onChange={handleChange}
              placeholder="123 Main St"
            />
            <Input
              label="Booking URL"
              name="bookingUrl"
              value={formValues.bookingUrl}
              onChange={handleChange}
              placeholder="https://example.com"
            />
            <Input
              label="Rating"
              name="rating"
              type="number"
              min="0"
              max="5"
              step="0.5"
              value={formValues.rating}
              onChange={handleChange}
              placeholder="4.5"
            />
            <div className="md:col-span-2 flex justify-end">
              <Button type="submit" isLoading={saving}>
                Add favorite
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {loading ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">Loading favorites...</CardContent>
          </Card>
        ) : favorites.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <MapPin className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">Start saving your favorite destinations and experiences.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {favorites.map((favorite) => (
              <Card key={favorite._id}>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-primary/10 p-2 text-primary">
                      <Heart className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold">{favorite.name || favorite.destination}</h2>
                      <p className="text-sm text-muted-foreground capitalize">{favorite.type}</p>
                    </div>
                  </div>
                  {favorite.address && <p className="text-sm text-muted-foreground">{favorite.address}</p>}
                  {favorite.rating !== undefined && (
                    <p className="text-sm text-muted-foreground">Rating: {favorite.rating.toFixed(1)}</p>
                  )}
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground">{favorite.destination}</p>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(favorite._id)}>
                      <Trash2 className="w-4 h-4 mr-2" /> Remove
                    </Button>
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
