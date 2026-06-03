import React from 'react';
import { Button } from './Button';
import { formatCurrency, formatDate } from '../utils/format';

type TripCardProps = {
  trip: any;
  onDelete?: (id: string) => void;
  onClick?: (id: string) => void;
};

export const TripCard: React.FC<TripCardProps> = ({ trip, onDelete, onClick }) => {
  return (
    <div className="rounded-lg border border-border bg-card shadow-sm">
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg">{trip.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{trip.destination}</p>
            <p className="text-xs text-muted-foreground">{formatDate(trip.startDate)} — {formatDate(trip.endDate)}</p>
          </div>
          <div className="text-right">
            <p className="font-semibold">{formatCurrency(trip.budget?.total || 0, trip.budget?.currency)}</p>
            <p className={`text-sm ${trip.status === 'completed' ? 'text-green-600' : trip.status === 'ongoing' ? 'text-blue-600' : 'text-yellow-600'}`}>{trip.status}</p>
          </div>
        </div>

        <p className="mt-3 text-sm text-muted-foreground">{trip.description || 'No description provided.'}</p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-2">
            <Button size="sm" onClick={() => onClick?.(trip._id)}>View</Button>
          </div>
          <div>
            <Button variant="destructive" size="sm" onClick={() => onDelete?.(trip._id)}>Delete</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripCard;
