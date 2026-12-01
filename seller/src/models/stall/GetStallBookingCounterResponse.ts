import { exists, mapValues } from '../../runtime.ts';
import {
  ListStallListingSearchItem,
  ListStallListingSearchItemFromJSON,
  ListStallListingSearchItemFromJSONTyped,
  ListStallListingSearchItemToJSON,
} from './ListStallListingSearchItem.ts';

export interface GetStallBookingCounterResponse {
  bookingId: string;
  street: string;
  capacity: number;
  boothKind: GetStallBookingCounterResponseBoothKindEnum;
  listings: Array<ListStallListingSearchItem>;
}

export enum GetStallBookingCounterResponseBoothKindEnum {
  Cart = 'cart',
  Booth = 'booth',
  Pavilion = 'pavilion'
}

export function GetStallBookingCounterResponseFromJSON(json: any): GetStallBookingCounterResponse {
  return GetStallBookingCounterResponseFromJSONTyped(json, false);
}

export function GetStallBookingCounterResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallBookingCounterResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookingId': json['bookingId'],
    'street': json['street'],
    'capacity': json['capacity'],
    'boothKind': json['boothKind'],
    'listings': ((json['listings'] as Array<any>).map(ListStallListingSearchItemFromJSON)),
  };
}

export function GetStallBookingCounterResponseToJSON(value?: GetStallBookingCounterResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookingId': value.bookingId,
    'street': value.street,
    'capacity': value.capacity,
    'boothKind': value.boothKind,
    'listings': ((value.listings as Array<any>).map(ListStallListingSearchItemToJSON)),
  };
}

