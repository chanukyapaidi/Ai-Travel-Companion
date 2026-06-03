import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Wallet,
  Sparkles,
  Sun,
  CloudRain,
  ShieldAlert,
  Navigation,
  Trash2,
  ArrowLeft,
  RefreshCw,
  Plane,
  Compass,
  ListTodo,
  FileText,
  DollarSign,
  TrendingUp,
} from 'lucide-react';
import { useTrip } from '../hooks/useTrip';
import { tripService, expenseService, aiService } from '../services';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import toast from 'react-hot-toast';
import { formatCurrency, formatDate } from '../utils/format';
import { Trip, Expense, ItineraryDay } from '../types';

export const TripDetails = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const navigate = useNavigate();
  const { deleteTrip, generateItinerary } = useTrip();

  const [trip, setTrip] = useState<Trip | null>(null);
  const [activeTab, setActiveTab] = useState<'itinerary' | 'budget' | 'ai-tools' | 'map' | 'weather'>('itinerary');
  const [loading, setLoading] = useState(true);
  const [generatingItinerary, setGeneratingItinerary] = useState(false);

  // Expense states
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loadingExpenses, setLoadingExpenses] = useState(false);
  const [savingExpense, setSavingExpense] = useState(false);
  const [expenseForm, setExpenseForm] = useState({
    title: '',
    amount: '',
    category: 'food' as Expense['category'],
    paymentMethod: 'Cash',
    date: '',
    description: '',
  });

  // AI Tools states
  const [loadingPacking, setLoadingPacking] = useState(false);
  const [packingList, setPackingList] = useState<{ category: string; items: string[]; checked?: Record<string, boolean> }[]>([]);
  const [loadingVisa, setLoadingVisa] = useState(false);
  const [visaAdvice, setVisaAdvice] = useState<string>('');
  const [nationality, setNationality] = useState('Indian');

  // Fetch Trip Details
  const fetchTripDetails = async () => {
    if (!tripId) return;
    setLoading(true);
    try {
      const data = await tripService.getTripById(tripId);
      setTrip(data);
      // Set default date for expense form
      if (data.startDate) {
        setExpenseForm((prev) => ({ ...prev, date: new Date(data.startDate).toISOString().split('T')[0] }));
      }
    } catch (err) {
      toast.error('Failed to load trip details');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const fetchExpenses = async () => {
    if (!tripId) return;
    setLoadingExpenses(true);
    try {
      const res = await expenseService.getTripExpenses(tripId);
      setExpenses(res.expenses);
      if (trip) {
        setTrip({
          ...trip,
          budget: {
            ...trip.budget,
            spent: res.statistics.total,
          },
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingExpenses(false);
    }
  };

  useEffect(() => {
    fetchTripDetails();
  }, [tripId]);

  useEffect(() => {
    if (trip) {
      fetchExpenses();
    }
  }, [tripId, trip?.budget?.spent]);

  // Actions
  const handleGenerateAI = async () => {
    if (!tripId) return;
    setGeneratingItinerary(true);
    const id = toast.loading('Consulting Travel AI to generate your plan...');
    try {
      const updated = await generateItinerary(tripId);
      if (updated) {
        setTrip(updated);
        toast.success('AI Itinerary created!', { id });
      } else {
        toast.error('Failed to create itinerary.', { id });
      }
    } catch (err) {
      toast.error('Failed to communicate with AI planner.', { id });
    } finally {
      setGeneratingItinerary(false);
    }
  };

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tripId || !expenseForm.title.trim() || !expenseForm.amount) return;

    setSavingExpense(true);
    try {
      await expenseService.addExpense(tripId, {
        title: expenseForm.title,
        amount: Number(expenseForm.amount),
        category: expenseForm.category,
        paymentMethod: expenseForm.paymentMethod,
        date: expenseForm.date,
        description: expenseForm.description,
        currency: trip?.budget?.currency || 'USD',
      });
      toast.success('Expense recorded successfully!');
      setExpenseForm({
        ...expenseForm,
        title: '',
        amount: '',
        description: '',
      });
      fetchExpenses();
    } catch (err) {
      toast.error('Failed to add expense');
    } finally {
      setSavingExpense(false);
    }
  };

  const handleDeleteExpense = async (expenseId: string) => {
    try {
      await expenseService.deleteExpense(expenseId);
      toast.success('Expense removed');
      fetchExpenses();
    } catch (err) {
      toast.error('Failed to delete expense');
    }
  };

  // AI Tools: Packing List
  const fetchPackingList = async () => {
    if (!trip) return;
    setLoadingPacking(true);
    try {
      const res = await aiService.generatePackingList({
        destination: trip.destination,
        days: trip.days,
        season: 'summer',
      });
      // Initialize checkboxes
      const list = res.map((cat: any) => ({
        ...cat,
        checked: {},
      }));
      setPackingList(list);
      toast.success('Custom packing list compiled!');
    } catch (err) {
      toast.error('Failed to compile packing list');
    } finally {
      setLoadingPacking(false);
    }
  };

  const togglePackingItem = (catIndex: number, item: string) => {
    setPackingList((prev) =>
      prev.map((cat, i) => {
        if (i !== catIndex) return cat;
        return {
          ...cat,
          checked: {
            ...cat.checked,
            [item]: !cat.checked?.[item],
          },
        };
      })
    );
  };

  // AI Tools: Visa Advice
  const fetchVisaAdvice = async () => {
    if (!trip) return;
    setLoadingVisa(true);
    try {
      const res = await aiService.getVisaAdvice({
        nationality,
        destination: trip.destination,
      });
      setVisaAdvice(res);
      toast.success('Visa requirements verified!');
    } catch (err) {
      toast.error('Failed to load visa guidelines');
    } finally {
      setLoadingVisa(false);
    }
  };

  // Memoized stats
  const budgetSpentPercent = useMemo(() => {
    if (!trip) return 0;
    const spent = trip.budget?.spent || 0;
    const total = trip.budget?.total || 1;
    return Math.min(Math.round((spent / total) * 100), 100);
  }, [trip]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <RefreshCw className="w-10 h-10 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse">Loading your custom travel plan...</p>
      </div>
    );
  }

  if (!trip) return null;

  return (
    <div className="space-y-8 pb-16">
      {/* Header Back Link */}
      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => navigate('/trips')}>
          <ArrowLeft className="w-4 h-4" /> Back to Trips
        </Button>
        <Button
          variant="destructive"
          size="sm"
          className="gap-1.5"
          onClick={async () => {
            if (window.confirm('Are you sure you want to delete this trip and its logged expenses?')) {
              await deleteTrip(trip._id);
              navigate('/trips');
            }
          }}
        >
          <Trash2 className="w-4 h-4" /> Remove Trip
        </Button>
      </div>

      {/* Main Glassmorphic Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border-2 border-border bg-card p-6 md:p-8 relative overflow-hidden backdrop-blur-lg bg-opacity-80 shadow-xl"
      >
        <div className="absolute top-0 left-0 right-0 h-2.5 bg-gradient-to-r from-primary via-accent to-purple-500" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-primary font-bold tracking-wide text-sm uppercase">
              <Plane className="w-4 h-4" />
              {trip.travelStyle} Style • {trip.days} Days Plan
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold">{trip.title}</h1>
            <p className="text-muted-foreground flex items-center gap-1.5">
              <MapPin className="w-4.5 h-4.5 text-accent" />
              {trip.destination}
            </p>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(trip.startDate)} — {formatDate(trip.endDate)}
            </p>
          </div>

          {/* Budget Widget Card */}
          <div className="rounded-xl border border-border bg-muted/50 p-5 min-w-[260px] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-muted-foreground">Trip Budget Tracker</span>
              <span className="font-extrabold text-primary">{budgetSpentPercent}%</span>
            </div>
            <div className="w-full h-3 rounded-full bg-border overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  budgetSpentPercent > 90 ? 'bg-red-500' : budgetSpentPercent > 60 ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${budgetSpentPercent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs pt-1.5 font-bold">
              <span>Spent: {formatCurrency(trip.budget?.spent || 0, trip.budget?.currency)}</span>
              <span>Total: {formatCurrency(trip.budget?.total, trip.budget?.currency)}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Interactive Feature Tabs */}
      <div className="flex flex-wrap gap-2 border-b-2 border-border pb-2 overflow-x-auto">
        {(['itinerary', 'budget', 'ai-tools', 'map', 'weather'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all capitalize ${
              activeTab === tab
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'hover:bg-accent/15 text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab === 'ai-tools' ? '✨ AI Extras' : tab}
          </button>
        ))}
      </div>

      {/* Tab Render Switchboard */}
      <div className="mt-6">
        <AnimatePresence mode="wait">
          {activeTab === 'itinerary' && (
            <motion.div
              key="itinerary"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              {generatingItinerary ? (
                <div className="rounded-2xl border-2 border-dashed border-primary/20 bg-primary/5 p-12 text-center space-y-6 max-w-xl mx-auto">
                  <Sparkles className="w-12 h-12 text-primary animate-bounce mx-auto" />
                  <h3 className="text-xl font-bold">Drafting AI Travel Itinerary</h3>
                  <p className="text-muted-foreground text-sm max-w-sm mx-auto leading-relaxed">
                    Our AI Travel Companion is building a customized schedule containing day-by-day sightseeing routes, popular hotels, transport tips, and dining spots!
                  </p>
                  <div className="flex justify-center gap-1.5">
                    <span className="w-3 h-3 bg-primary rounded-full animate-ping" />
                    <span className="w-3 h-3 bg-primary rounded-full animate-ping delay-150" />
                    <span className="w-3 h-3 bg-primary rounded-full animate-ping delay-300" />
                  </div>
                </div>
              ) : !trip.aiGenerated || !trip.itinerary || trip.itinerary.length === 0 ? (
                <div className="rounded-2xl border border-border bg-card p-10 text-center space-y-6 max-w-xl mx-auto shadow-md">
                  <Compass className="w-16 h-16 text-primary mx-auto opacity-80" />
                  <h3 className="text-2xl font-bold">Uncharted Itinerary</h3>
                  <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
                    This trip currently does not have an AI-designed itinerary. Let our system design the perfect day-by-day schedule matching your interests, travel style, and budget!
                  </p>
                  <Button size="lg" onClick={handleGenerateAI} className="gap-2 w-full sm:w-auto">
                    <Sparkles className="w-5 h-5 text-white" />
                    Generate AI Travel Plan
                  </Button>
                </div>
              ) : (
                <div className="space-y-8">
                  {/* Timeline Title */}
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                      <ListTodo className="w-6 h-6 text-primary" />
                      Day-by-Day Detailed Plan
                    </h2>
                    <Button variant="outline" size="sm" onClick={handleGenerateAI} className="gap-1 text-xs">
                      <RefreshCw className="w-3.5 h-3.5" /> Regenerate Plan
                    </Button>
                  </div>

                  {/* Vertical Timeline */}
                  <div className="relative border-l-2 border-primary/30 pl-6 ml-4 space-y-12">
                    {trip.itinerary.map((day: ItineraryDay, index: number) => (
                      <motion.div
                        key={day.day}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative"
                      >
                        {/* Day Node Bullet */}
                        <div className="absolute -left-[35px] top-0.5 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shadow-md border-2 border-background">
                          {day.day}
                        </div>

                        {/* Card Contents */}
                        <Card className="hover:shadow-md transition-shadow">
                          <CardHeader className="pb-4">
                            <CardTitle className="text-lg md:text-xl font-bold text-foreground">
                              {day.title}
                            </CardTitle>
                            {day.description && (
                              <CardDescription className="text-sm">{day.description}</CardDescription>
                            )}
                          </CardHeader>
                          <CardContent className="space-y-6">
                            {/* Activities Timeline */}
                            <div className="space-y-4">
                              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Activities Schedule</p>
                              <div className="space-y-3">
                                {day.activities.map((act, actIdx) => (
                                  <div key={actIdx} className="flex gap-4 p-3 rounded-lg border border-border/50 bg-muted/20">
                                    <div className="text-xs font-extrabold text-primary shrink-0 pt-0.5">{act.time}</div>
                                    <div className="space-y-1">
                                      <p className="text-sm font-semibold text-foreground">{act.activity}</p>
                                      {act.location && (
                                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                                          <MapPin className="w-3 h-3 text-accent" /> {act.location}
                                        </p>
                                      )}
                                      {act.notes && <p className="text-xs italic text-muted-foreground/80 mt-1">Note: {act.notes}</p>}
                                      {act.cost > 0 && <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary mt-1">Est. cost: {formatCurrency(act.cost)}</span>}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Dining Options */}
                            {day.meals && day.meals.length > 0 && (
                              <div className="space-y-3 border-t border-border pt-4">
                                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Meals & Dining</p>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                  {day.meals.map((meal, mealIdx) => (
                                    <div key={mealIdx} className="p-3 rounded-lg border border-border/50 bg-card flex flex-col justify-between space-y-2">
                                      <div>
                                        <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-accent/10 text-accent">{meal.type}</span>
                                        <p className="text-xs font-bold text-foreground mt-2">{meal.restaurant}</p>
                                        <p className="text-[11px] text-muted-foreground">{meal.cuisine}</p>
                                      </div>
                                      <p className="text-xs font-extrabold text-muted-foreground">Cost: ~{formatCurrency(meal.estimatedCost)}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Accommodation Option */}
                            {day.accommodation && (
                              <div className="space-y-3 border-t border-border pt-4">
                                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Accommodation</p>
                                <div className="p-4 rounded-xl border-2 border-border/50 bg-muted/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                  <div className="space-y-1">
                                    <h4 className="text-sm font-bold text-foreground">{day.accommodation.name}</h4>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                      <MapPin className="w-3.5 h-3.5 text-red-500" /> {day.accommodation.address}
                                    </p>
                                    {day.accommodation.amenities && (
                                      <div className="flex flex-wrap gap-1 pt-1.5">
                                        {day.accommodation.amenities.map((am) => (
                                          <span key={am} className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-muted border border-border text-muted-foreground">{am}</span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                  <div className="text-right shrink-0">
                                    <p className="text-sm font-bold">{formatCurrency(day.accommodation.costPerNight)} <span className="text-[10px] font-medium text-muted-foreground">/ night</span></p>
                                    <p className="text-[10px] text-muted-foreground mt-0.5">Check-in: {day.accommodation.checkInTime || '02:00 PM'}</p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'budget' && (
            <motion.div
              key="budget"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Left Side: Expense Logger Form */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Wallet className="w-5 h-5 text-primary" /> Log Expense
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleAddExpense} className="space-y-4">
                      <Input
                        label="Expense Title"
                        name="title"
                        value={expenseForm.title}
                        onChange={(e) => setExpenseForm({ ...expenseForm, title: e.target.value })}
                        placeholder="Taxi ride to beach"
                        required
                      />
                      <Input
                        label="Amount"
                        type="number"
                        name="amount"
                        step="0.01"
                        value={expenseForm.amount}
                        onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                        placeholder="25.00"
                        required
                      />
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Category</label>
                        <select
                          value={expenseForm.category}
                          onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value as Expense['category'] })}
                          className="w-full rounded-lg border-2 border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        >
                          <option value="food">Food & Dining</option>
                          <option value="transport">Transport</option>
                          <option value="accommodation">Accommodation</option>
                          <option value="activities">Activities</option>
                          <option value="shopping">Shopping</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <Input
                        label="Date"
                        type="date"
                        name="date"
                        value={expenseForm.date}
                        onChange={(e) => setExpenseForm({ ...expenseForm, date: e.target.value })}
                        required
                      />
                      <Input
                        label="Note (Optional)"
                        name="description"
                        value={expenseForm.description}
                        onChange={(e) => setExpenseForm({ ...expenseForm, description: e.target.value })}
                        placeholder="Splitted with friends"
                      />
                      <Button type="submit" className="w-full" isLoading={savingExpense}>
                        Add Expense
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Right Side: Expense List */}
              <div className="lg:col-span-2 space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-accent" /> Expense Log Journal
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {loadingExpenses ? (
                      <p className="text-sm text-muted-foreground animate-pulse">Loading expense logs...</p>
                    ) : expenses.length === 0 ? (
                      <div className="text-center py-10 space-y-3">
                        <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto opacity-50" />
                        <p className="text-muted-foreground text-sm">No expenses recorded yet. Fill the form to log your first expenditure!</p>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                        {expenses.map((exp) => (
                          <div key={exp._id} className="flex justify-between items-center p-3 rounded-lg border border-border bg-card hover:bg-muted/10 transition-colors">
                            <div className="space-y-0.5">
                              <p className="font-semibold text-sm">{exp.title}</p>
                              <p className="text-[11px] text-muted-foreground capitalize">
                                {exp.category} • {exp.paymentMethod} • {formatDate(exp.date)}
                              </p>
                              {exp.description && <p className="text-xs italic text-muted-foreground/80">{exp.description}</p>}
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="font-extrabold text-sm text-foreground">
                                - {formatCurrency(exp.amount, exp.currency)}
                              </span>
                              <button
                                onClick={() => handleDeleteExpense(exp._id)}
                                className="text-muted-foreground hover:text-red-500 transition-colors p-1"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}

          {activeTab === 'ai-tools' && (
            <motion.div
              key="ai-tools"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* Packing List Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ListTodo className="w-5 h-5 text-primary" /> Custom AI Packing Checklist
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Generate an optimized category-wise packing checklist tailored to your days and climate.
                  </p>
                  {packingList.length === 0 ? (
                    <Button onClick={fetchPackingList} isLoading={loadingPacking} className="w-full gap-2">
                      <Sparkles className="w-4 h-4" /> Compile Packing List
                    </Button>
                  ) : (
                    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                      {packingList.map((cat, catIdx) => (
                        <div key={catIdx} className="space-y-2 border-b border-border/50 pb-3 last:border-0 last:pb-0">
                          <p className="text-xs font-extrabold uppercase tracking-wider text-primary">{cat.category}</p>
                          <div className="space-y-1.5">
                            {cat.items.map((item, itemIdx) => (
                              <label key={itemIdx} className="flex items-center gap-2.5 text-sm cursor-pointer p-1.5 hover:bg-muted/30 rounded">
                                <input
                                  type="checkbox"
                                  checked={cat.checked?.[item] || false}
                                  onChange={() => togglePackingItem(catIdx, item)}
                                  className="w-4 h-4 rounded border-2 border-primary text-primary focus:ring-primary focus:ring-opacity-20 cursor-pointer"
                                />
                                <span className={cat.checked?.[item] ? 'line-through text-muted-foreground' : ''}>
                                  {item}
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Visa Advice Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-accent" /> AI Visa Requirements & Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Get accurate visa guidelines, mandatory documents, processing fees, and validity checks.
                  </p>
                  
                  {visaAdvice ? (
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl border border-border bg-muted/20 text-sm whitespace-pre-wrap leading-relaxed max-h-[350px] overflow-y-auto">
                        {visaAdvice}
                      </div>
                      <Button variant="outline" onClick={() => setVisaAdvice('')} className="w-full">
                        Refresh Advice
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold uppercase text-muted-foreground">Select Your Nationality</label>
                        <select
                          value={nationality}
                          onChange={(e) => setNationality(e.target.value)}
                          className="w-full rounded-lg border-2 border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        >
                          <option value="Indian">Indian Passport</option>
                          <option value="American">United States Passport</option>
                          <option value="British">British Passport</option>
                          <option value="Canadian">Canadian Passport</option>
                          <option value="Australian">Australian Passport</option>
                        </select>
                      </div>
                      <Button onClick={fetchVisaAdvice} isLoading={loadingVisa} className="w-full gap-2">
                        <Sparkles className="w-4 h-4" /> Check Visa Requirements
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === 'map' && (
            <motion.div
              key="map"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Navigation className="w-5 h-5 text-primary" /> Interactive Maps & Route Navigation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Visualizing travel route pins, attractions, accommodations, and transit distances dynamically.
                  </p>
                  
                  {/* Premium mock map route */}
                  <div className="relative w-full h-[380px] rounded-xl overflow-hidden border-2 border-border bg-slate-900 flex items-center justify-center p-6 text-center">
                    {/* Simulated grid lines */}
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
                    
                    {/* Floating path */}
                    <svg className="absolute w-full h-full stroke-primary stroke-[3] fill-none opacity-40 animate-pulse pointer-events-none">
                      <path d="M 120 180 Q 250 80 380 200 T 640 180" />
                    </svg>

                    <div className="relative space-y-4 max-w-sm">
                      <MapPin className="w-12 h-12 text-primary mx-auto animate-bounce" />
                      <h4 className="text-lg font-bold text-white">Route Layout: {trip.destination}</h4>
                      <p className="text-xs text-slate-300">
                        Visualizing paths between local hotels, best shacks, and nightlife clubs. Since Google Maps API key is fully modular, you can load real-time coordinates.
                      </p>
                      
                      <div className="flex flex-wrap justify-center gap-2 pt-2">
                        <span className="text-[10px] font-bold px-2 py-1 rounded bg-slate-800 text-slate-200 border border-slate-700">Hotel Resort ➔ 0.0 km</span>
                        <span className="text-[10px] font-bold px-2 py-1 rounded bg-slate-800 text-slate-200 border border-slate-700">Beach Sightseeing ➔ 2.4 km</span>
                        <span className="text-[10px] font-bold px-2 py-1 rounded bg-slate-800 text-slate-200 border border-slate-700">Sunset Dinner ➔ 4.8 km</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === 'weather' && (
            <motion.div
              key="weather"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {/* Temperature & Stats */}
              <Card className="md:col-span-1 bg-gradient-to-br from-primary/10 via-background to-background border-2 border-border/80">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Sun className="w-5 h-5 text-yellow-500" /> Current Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 py-4 text-center md:text-left">
                  <div className="space-y-1">
                    <p className="text-6xl font-black text-foreground">31°C</p>
                    <p className="text-sm font-extrabold text-primary">Sunny & Humid</p>
                  </div>
                  <div className="border-t border-border pt-4 text-xs space-y-2 font-semibold">
                    <p className="text-muted-foreground flex justify-between">
                      <span>Humidity</span> <span className="text-foreground">68%</span>
                    </p>
                    <p className="text-muted-foreground flex justify-between">
                      <span>Wind speed</span> <span className="text-foreground">12 km/h</span>
                    </p>
                    <p className="text-muted-foreground flex justify-between">
                      <span>Precipitation</span> <span className="text-foreground">10%</span>
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Rain Alerts & Advice */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CloudRain className="w-5 h-5 text-accent" /> Travel Weather Forecast & Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5 flex gap-3">
                    <ShieldAlert className="w-6 h-6 text-yellow-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-yellow-600">Best Travel Season Warning</h4>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        Currently ideal tropical climate for beach strolls and heritage sightseeing in {trip.destination}. Ensure to carry UV sunscreen protective gear!
                      </p>
                    </div>
                  </div>

                  {/* 5-day forecast mock */}
                  <div className="space-y-3 pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">5-Day Temperature Outlook</p>
                    <div className="grid grid-cols-5 gap-2">
                      {[
                        { day: 'Mon', temp: '32°C', icon: Sun },
                        { day: 'Tue', temp: '31°C', icon: Sun },
                        { day: 'Wed', temp: '29°C', icon: CloudRain },
                        { day: 'Thu', temp: '30°C', icon: Sun },
                        { day: 'Fri', temp: '31°C', icon: Sun },
                      ].map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <div key={idx} className="p-3 rounded-lg border border-border/80 bg-muted/20 text-center space-y-1">
                            <span className="text-xs text-muted-foreground font-bold">{item.day}</span>
                            <Icon className="w-5 h-5 mx-auto text-primary" />
                            <p className="text-xs font-extrabold text-foreground">{item.temp}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TripDetails;
