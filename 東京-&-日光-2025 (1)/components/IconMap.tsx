import React from 'react';
import { Plane, Car, Train, BedDouble, Utensils, Camera, ShoppingBag, PartyPopper, MapPin } from 'lucide-react';
import { EventType } from '../types';

export const getEventIcon = (type: EventType, className: string = "w-5 h-5") => {
  switch (type) {
    case EventType.FLIGHT:
      return <Plane className={className} />;
    case EventType.TRANSPORT:
      return <Car className={className} />; // Or Train based on context, generic travel
    case EventType.STAY:
      return <BedDouble className={className} />;
    case EventType.FOOD:
      return <Utensils className={className} />;
    case EventType.SIGHTSEEING:
      return <Camera className={className} />;
    case EventType.SHOPPING:
      return <ShoppingBag className={className} />;
    case EventType.ACTIVITY:
      return <PartyPopper className={className} />;
    default:
      return <MapPin className={className} />;
  }
};

export const getEventColor = (type: EventType) => {
  switch (type) {
    case EventType.FLIGHT:
    case EventType.TRANSPORT:
      return "bg-blue-100 text-blue-600 border-blue-200";
    case EventType.STAY:
      return "bg-indigo-100 text-indigo-600 border-indigo-200";
    case EventType.FOOD:
      return "bg-orange-100 text-orange-600 border-orange-200";
    case EventType.SIGHTSEEING:
      return "bg-emerald-100 text-emerald-600 border-emerald-200";
    case EventType.SHOPPING:
      return "bg-pink-100 text-pink-600 border-pink-200";
    case EventType.ACTIVITY:
      return "bg-yellow-100 text-yellow-600 border-yellow-200";
    default:
      return "bg-gray-100 text-gray-600 border-gray-200";
  }
};