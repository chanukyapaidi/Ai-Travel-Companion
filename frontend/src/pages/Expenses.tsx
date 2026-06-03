import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTrip } from '../hooks/useTrip';
import { expenseService } from '../services';
import { Button } from '../components/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Input } from '../components/Input';
import { formatCurrency, formatDate } from '../utils/format';
import { Expense } from '../types';

const categoryOptions = [
  'accommodation',
  'food',
  'transport',
  'activities',
  'shopping',
  'other',
] as const;

const chartColors = ['#0ea5e9', '#7c3aed', '#f97316', '#22c55e', '#eab308', '#ec4899'];

const initialExpenseForm = {
  title: '',
  amount: '',
  category: 'other',
  paymentMethod: '',
  date: '',
  description: '',
};

export const Expenses = () => {
  const { trips, fetchTrips } = useTrip();
  const [selectedTripId, setSelectedTripId] = useState('');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [statistics, setStatistics] = useState<{ total: number; byCategory: Record<string, number>; count: number }>({
    total: 0,
    byCategory: {},
    count: 0,
  });
  const [analytics, setAnalytics] = useState<any>(null);
  const [expenseForm, setExpenseForm] = useState(initialExpenseForm);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]);

  useEffect(() => {
    if (trips.length > 0 && !selectedTripId) {
      setSelectedTripId(trips[0]._id);
    }
  }, [trips, selectedTripId]);

  useEffect(() => {
    if (!selectedTripId) {
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        const expenseResponse = await expenseService.getTripExpenses(selectedTripId);
        const analyticsResponse = await expenseService.getAnalytics(selectedTripId);

        setExpenses(expenseResponse.expenses);
        setStatistics({
          total: expenseResponse.statistics.total,
          byCategory: expenseResponse.statistics.byCategory,
          count: expenseResponse.expenses.length,
        });
        setAnalytics(analyticsResponse);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedTripId]);

  const handleFormChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setExpenseForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateExpense = () => {
    const errors: Record<string, string> = {};

    if (!expenseForm.title.trim()) errors.title = 'Title is required';
    if (!expenseForm.amount || Number(expenseForm.amount) <= 0) errors.amount = 'Enter a valid amount';
    if (!expenseForm.paymentMethod.trim()) errors.paymentMethod = 'Payment method is required';
    if (!expenseForm.date) errors.date = 'Date is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleExpenseSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedTripId || !validateExpense()) {
      return;
    }

    setSaving(true);
    try {
      await expenseService.addExpense(selectedTripId, {
        title: expenseForm.title,
        amount: Number(expenseForm.amount),
        category: expenseForm.category,
        paymentMethod: expenseForm.paymentMethod,
        date: expenseForm.date,
        description: expenseForm.description,
        currency: 'USD',
      });

      setExpenseForm(initialExpenseForm);
      const expenseResponse = await expenseService.getTripExpenses(selectedTripId);
      const analyticsResponse = await expenseService.getAnalytics(selectedTripId);
      setExpenses(expenseResponse.expenses);
      setStatistics({
        total: expenseResponse.statistics.total,
        byCategory: expenseResponse.statistics.byCategory,
        count: expenseResponse.expenses.length,
      });
      setAnalytics(analyticsResponse);
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const categoryData = useMemo(
    () =>
      analytics
        ? Object.entries(analytics.byCategory).map(([name, value]) => ({ name, value }))
        : [],
    [analytics]
  );

  const dateData = useMemo(
    () =>
      analytics
        ? Object.entries(analytics.byDate).map(([date, amount]) => ({ date, amount }))
        : [],
    [analytics]
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Expenses</h1>
          <p className="text-muted-foreground">Track trip spending and review analytics by category and date.</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Card>
            <CardContent>
              <p className="text-sm text-muted-foreground">Tracked expenses</p>
              <p className="text-3xl font-bold">{statistics.count}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <p className="text-sm text-muted-foreground">Total spent</p>
              <p className="text-3xl font-bold">{formatCurrency(statistics.total)}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr,0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Expense journal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Trip</label>
                <select
                  value={selectedTripId}
                  onChange={(event) => setSelectedTripId(event.target.value)}
                  className="w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {trips.map((trip) => (
                    <option key={trip._id} value={trip._id}>
                      {trip.title} • {trip.destination}
                    </option>
                  ))}
                </select>
              </div>
              <div className="rounded-lg border border-border bg-muted p-4">
                <p className="text-sm uppercase tracking-wide text-muted-foreground">Budget</p>
                {analytics ? (
                  <div className="mt-2 space-y-1">
                    <p className="text-lg font-semibold">{formatCurrency(analytics.totalSpent)}</p>
                    <p className="text-sm text-muted-foreground">Remaining {formatCurrency(analytics.budgetRemaining)}</p>
                    <p className="text-sm text-muted-foreground">Used {analytics.percentageUsed}%</p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Select a trip to view analytics.</p>
                )}
              </div>
            </div>

            <form onSubmit={handleExpenseSubmit} className="grid gap-4 md:grid-cols-2">
              <Input
                label="Expense title"
                name="title"
                value={expenseForm.title}
                onChange={handleFormChange}
                error={formErrors.title}
                placeholder="Taxi to hotel"
              />
              <Input
                label="Amount"
                name="amount"
                type="number"
                step="0.01"
                value={expenseForm.amount}
                onChange={handleFormChange}
                error={formErrors.amount}
                placeholder="45.00"
              />
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Category</label>
                <select
                  name="category"
                  value={expenseForm.category}
                  onChange={handleFormChange}
                  className="w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {categoryOptions.map((category) => (
                    <option key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <Input
                label="Payment method"
                name="paymentMethod"
                value={expenseForm.paymentMethod}
                onChange={handleFormChange}
                error={formErrors.paymentMethod}
                placeholder="Credit card"
              />
              <Input
                label="Date"
                name="date"
                type="date"
                value={expenseForm.date}
                onChange={handleFormChange}
                error={formErrors.date}
              />
              <Input
                label="Description"
                name="description"
                value={expenseForm.description}
                onChange={handleFormChange}
                placeholder="Optional note"
                className="md:col-span-2"
              />
              <div className="md:col-span-2 flex justify-end">
                <Button type="submit" isLoading={saving}>
                  Add expense
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Analytics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {analytics ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-border bg-muted p-4">
                    <p className="text-sm text-muted-foreground">Daily average</p>
                    <p className="text-2xl font-bold">{formatCurrency(Number(analytics.dailyAverage))}</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted p-4">
                    <p className="text-sm text-muted-foreground">Budget used</p>
                    <p className="text-2xl font-bold">{analytics.percentageUsed}%</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          paddingAngle={4}
                        >
                          {categoryData.map((entry, index) => (
                            <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={dateData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="amount" fill="#0ea5e9" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Select a trip to load analytics and charts.</p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Expense details</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-muted-foreground">Loading expense details...</p>
          ) : expenses.length === 0 ? (
            <p className="text-muted-foreground">No expenses recorded yet for this trip.</p>
          ) : (
            <div className="space-y-3">
              {expenses.map((expense) => (
                <div key={expense._id} className="rounded-lg border border-border p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold">{expense.title}</p>
                      <p className="text-sm text-muted-foreground">{expense.category} • {expense.paymentMethod}</p>
                    </div>
                    <p className="font-semibold">{formatCurrency(expense.amount, expense.currency)}</p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{expense.description || 'No description provided.'}</p>
                  <p className="text-xs text-muted-foreground mt-1">{formatDate(expense.date)}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
