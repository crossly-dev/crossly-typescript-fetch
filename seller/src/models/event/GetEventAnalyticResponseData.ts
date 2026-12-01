import { exists, mapValues } from '../../runtime.ts';
export interface GetEventAnalyticResponseData {
  views: number;
  going: number;
  interested: number;
  rsvpRate: number;
  linkedListings: number;
  orders: number;
  units: number;
  revenueCents: number;
}

export function GetEventAnalyticResponseDataFromJSON(json: any): GetEventAnalyticResponseData {
  return GetEventAnalyticResponseDataFromJSONTyped(json, false);
}

export function GetEventAnalyticResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEventAnalyticResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'views': json['views'],
    'going': json['going'],
    'interested': json['interested'],
    'rsvpRate': json['rsvpRate'],
    'linkedListings': json['linkedListings'],
    'orders': json['orders'],
    'units': json['units'],
    'revenueCents': json['revenueCents'],
  };
}

export function GetEventAnalyticResponseDataToJSON(value?: GetEventAnalyticResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'views': value.views,
    'going': value.going,
    'interested': value.interested,
    'rsvpRate': value.rsvpRate,
    'linkedListings': value.linkedListings,
    'orders': value.orders,
    'units': value.units,
    'revenueCents': value.revenueCents,
  };
}

