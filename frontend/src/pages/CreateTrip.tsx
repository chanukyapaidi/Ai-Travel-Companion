import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useTrip } from '../hooks/useTrip';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export const CreateTrip = () => {
  const navigate = useNavigate();
  const { createTrip } = useTrip();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: '',
    destination: 'India',
    startDate: '',
    endDate: '',
    budgetTotal: '',
    travelers: '1',
    travelStyle: 'moderate',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const validate = () => {
    if (!form.destination.trim()) return 'Destination required';
    if (!form.startDate || !form.endDate) return 'Dates required';
    if (new Date(form.endDate) < new Date(form.startDate)) return 'End date must be after start';
    if (!form.budgetTotal || Number(form.budgetTotal) <= 0) return 'Budget required';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) return toast.error(err);
    setIsSubmitting(true);

    const days = Math.max(
      1,
      Math.ceil((new Date(form.endDate).getTime() - new Date(form.startDate).getTime()) / (1000 * 60 * 60 * 24))
    );

    const tripData = {
      title: form.title || form.destination,
      destination: form.destination,
      description: form.notes,
      notes: form.notes,
      startDate: form.startDate,
      endDate: form.endDate,
      days,
      budget: {
        total: Number(form.budgetTotal),
        currency: 'USD',
        spent: 0,
      },
      travelers: Number(form.travelers),
      travelStyle: form.travelStyle,
      interests: ['general'],
      status: 'planning',
      isPublic: false,
      aiGenerated: false,
    };

    console.log('[CreateTrip] submitting trip', tripData);

    const trip = await createTrip(tripData);
    setIsSubmitting(false);
    if (trip) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create Trip</h1>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <Input label="Title" name="title" value={form.title} onChange={handleChange} />
        <Input label="Destination" name="destination" value={form.destination} onChange={handleChange} />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Start date" type="date" name="startDate" value={form.startDate} onChange={handleChange} />
          <Input label="End date" type="date" name="endDate" value={form.endDate} onChange={handleChange} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Budget" type="number" name="budgetTotal" value={form.budgetTotal} onChange={handleChange} />
          <Input label="Travelers" type="number" name="travelers" value={form.travelers} onChange={handleChange} />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground">Travel style</label>
          <select name="travelStyle" value={form.travelStyle} onChange={handleChange} className="w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground">
            <option value="budget">Budget</option>
            <option value="moderate">Moderate</option>
            <option value="luxury">Luxury</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground">Notes</label>
          <textarea name="notes" value={form.notes} onChange={handleChange} className="mt-1 w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground" rows={4} />
        </div>
        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving...' : 'Create Trip'}</Button>
        </div>
      </form>
    </div>
  );
};

export default CreateTrip;
