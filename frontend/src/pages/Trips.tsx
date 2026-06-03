import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Plus, Trash2, MapPin } from 'lucide-react';
import { useTrip } from '../hooks/useTrip';
import { Button } from '../components/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Input } from '../components/Input';
import { formatCurrency, formatDate, getDaysDifference } from '../utils/format';
import { useAuthStore } from '../context/store';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const initialFormState = {
  title: '',
  destination: 'India',
  description: '',
  startDate: '',
  endDate: '',
  budgetTotal: '',
  travelStyle: 'budget',
  interests: '',
};

export const Trips = () => {
  const { trips, isLoading, fetchTrips, createTrip, deleteTrip } = useTrip();
  const token = useAuthStore((s) => s.token);
  const navigate = useNavigate();
  const [formValues, setFormValues] = useState(initialFormState);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    if (token) {
      fetchTrips();
    }
  }, [fetchTrips, token]);

  const upcomingCount = useMemo(
    () => trips.filter((trip) => new Date(trip.startDate) > new Date()).length,
    [trips]
  );

  const totalBudget = useMemo(
    () => trips.reduce((sum, trip) => sum + trip.budget.total, 0),
    [trips]
  );

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const errors: Record<string, string> = {};

    if (!formValues.title.trim()) errors.title = 'Title is required';
    if (!formValues.destination.trim()) errors.destination = 'Destination is required';
    if (!formValues.startDate) errors.startDate = 'Start date is required';
    if (!formValues.endDate) errors.endDate = 'End date is required';
    if (!formValues.budgetTotal || Number(formValues.budgetTotal) <= 0)
      errors.budgetTotal = 'Budget must be greater than zero';
    if (formValues.startDate && formValues.endDate && new Date(formValues.endDate) < new Date(formValues.startDate))
      errors.endDate = 'End date must be after start date';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    const days = Math.max(
      1,
      getDaysDifference(formValues.startDate, formValues.endDate)
    );

    await createTrip({
      title: formValues.title,
      destination: formValues.destination,
      description: formValues.description,
      startDate: formValues.startDate,
      endDate: formValues.endDate,
      days,
      budget: {
        total: Number(formValues.budgetTotal),
        currency: 'USD',
        spent: 0,
      },
      travelStyle: formValues.travelStyle as 'budget' | 'moderate' | 'luxury',
      interests: formValues.interests
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean),
      status: 'planning',
      isPublic: false,
      aiGenerated: false,
    });

    setFormValues(initialFormState);
    setFormErrors({});
  };

  const handleAddClick = () => {
    if (!token) {
      toast.error('Please sign in to add a trip');
      navigate('/login');
      return;
    }

    // Scroll to the create trip form and focus the title input
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const firstInput = formRef.current.querySelector<HTMLInputElement>('input[name="title"]');
      firstInput?.focus();
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Trips</h1>
          <p className="text-muted-foreground">
            Manage your trips, budgets, and itinerary details from one place.
          </p>
        </div>
        <Button className="gap-2" onClick={handleAddClick}>
          <Plus className="w-4 h-4" /> Add trip
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">Total trips</p>
            <p className="text-3xl font-bold">{trips.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">Upcoming trips</p>
            <p className="text-3xl font-bold text-primary">{upcomingCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">Total budget</p>
            <p className="text-3xl font-bold">{formatCurrency(totalBudget)}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create a new trip</CardTitle>
        </CardHeader>
        <form ref={formRef} onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
          <Input
            label="Trip title"
            name="title"
            value={formValues.title}
            onChange={handleChange}
            error={formErrors.title}
            placeholder="Weekend in Lisbon"
          />
          <Input
            label="Destination"
            name="destination"
            value={formValues.destination}
            onChange={handleChange}
            error={formErrors.destination}
            placeholder="Lisbon, Portugal"
          />
          <Input
            label="Start date"
            type="date"
            name="startDate"
            value={formValues.startDate}
            onChange={handleChange}
            error={formErrors.startDate}
          />
          <Input
            label="End date"
            type="date"
            name="endDate"
            value={formValues.endDate}
            onChange={handleChange}
            error={formErrors.endDate}
          />
          <Input
            label="Budget total"
            name="budgetTotal"
            type="number"
            step="0.01"
            value={formValues.budgetTotal}
            onChange={handleChange}
            error={formErrors.budgetTotal}
            placeholder="1200"
          />
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">Travel style</label>
            <select
              name="travelStyle"
              value={formValues.travelStyle}
              onChange={handleChange}
              className="w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="budget">Budget</option>
              <option value="moderate">Moderate</option>
              <option value="luxury">Luxury</option>
            </select>
          </div>
          <Input
            label="Interests"
            name="interests"
            value={formValues.interests}
            onChange={handleChange}
            helperText="Comma-separated interests, e.g. food, culture, beaches"
          />
          <div className="md:col-span-2">
            <Input
              label="Description"
              name="description"
              value={formValues.description}
              onChange={handleChange}
              placeholder="Add a short trip overview"
            />
          </div>
          <div className="md:col-span-2 flex justify-end">
            <Button type="submit">Save trip</Button>
          </div>
        </form>
      </Card>

      <div className="space-y-4">
        {isLoading ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">Loading trips...</CardContent>
          </Card>
        ) : trips.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <MapPin className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">No trips found. Create one to get started.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {trips.map((trip) => (
              <Card key={trip._id}>
                <CardContent className="space-y-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h2 className="text-xl font-semibold">{trip.title}</h2>
                      <p className="text-sm text-muted-foreground mt-1">{trip.destination}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(trip.budget.total, trip.budget.currency)}</p>
                      <p className="text-sm text-muted-foreground">{trip.status}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-lg border border-border bg-muted p-3">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Dates</p>
                      <p className="text-sm">{formatDate(trip.startDate)} — {formatDate(trip.endDate)}</p>
                    </div>
                    <div className="rounded-lg border border-border bg-muted p-3">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Days</p>
                      <p className="text-sm">{trip.days}</p>
                    </div>
                    <div className="rounded-lg border border-border bg-muted p-3">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Style</p>
                      <p className="text-sm capitalize">{trip.travelStyle}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                    <p className="text-sm text-muted-foreground">{trip.description || 'No description available.'}</p>
                    <Button variant="destructive" size="sm" onClick={() => deleteTrip(trip._id)}>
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
