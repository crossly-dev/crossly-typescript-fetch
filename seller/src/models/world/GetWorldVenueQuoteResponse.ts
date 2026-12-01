import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldVenueQuoteResponseVenue,
  GetWorldVenueQuoteResponseVenueFromJSON,
  GetWorldVenueQuoteResponseVenueFromJSONTyped,
  GetWorldVenueQuoteResponseVenueToJSON,
} from './GetWorldVenueQuoteResponseVenue.ts';

export interface GetWorldVenueQuoteResponse {
  venueId: string;
  startsOn: string;
  endsOn: string;
  days: number;
  dayCents: number;
  totalCents: number;
  /**
   * The last day a cancellation gives the whole rent back (YYYY-MM-DD).
   */
  fullRefundUntil: string;
  available: boolean;
  venue: GetWorldVenueQuoteResponseVenue;
}

export function GetWorldVenueQuoteResponseFromJSON(json: any): GetWorldVenueQuoteResponse {
  return GetWorldVenueQuoteResponseFromJSONTyped(json, false);
}

export function GetWorldVenueQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldVenueQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'venueId': json['venueId'],
    'startsOn': json['startsOn'],
    'endsOn': json['endsOn'],
    'days': json['days'],
    'dayCents': json['dayCents'],
    'totalCents': json['totalCents'],
    'fullRefundUntil': json['fullRefundUntil'],
    'available': json['available'],
    'venue': GetWorldVenueQuoteResponseVenueFromJSON(json['venue']),
  };
}

export function GetWorldVenueQuoteResponseToJSON(value?: GetWorldVenueQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'venueId': value.venueId,
    'startsOn': value.startsOn,
    'endsOn': value.endsOn,
    'days': value.days,
    'dayCents': value.dayCents,
    'totalCents': value.totalCents,
    'fullRefundUntil': value.fullRefundUntil,
    'available': value.available,
    'venue': GetWorldVenueQuoteResponseVenueToJSON(value.venue),
  };
}

