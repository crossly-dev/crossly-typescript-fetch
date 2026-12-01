import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStallBookResponseBookingQuote,
  CreateStallBookResponseBookingQuoteFromJSON,
  CreateStallBookResponseBookingQuoteFromJSONTyped,
  CreateStallBookResponseBookingQuoteToJSON,
} from './CreateStallBookResponseBookingQuote.ts';
import {
  GetStallQuoteResponseQuoteOwner,
  GetStallQuoteResponseQuoteOwnerFromJSON,
  GetStallQuoteResponseQuoteOwnerFromJSONTyped,
  GetStallQuoteResponseQuoteOwnerToJSON,
} from './GetStallQuoteResponseQuoteOwner.ts';
import {
  GetStallQuoteResponseQuoteRailsItem,
  GetStallQuoteResponseQuoteRailsItemFromJSON,
  GetStallQuoteResponseQuoteRailsItemFromJSONTyped,
  GetStallQuoteResponseQuoteRailsItemToJSON,
} from './GetStallQuoteResponseQuoteRailsItem.ts';
import {
  GetStallQuoteResponseQuoteUnits,
  GetStallQuoteResponseQuoteUnitsFromJSON,
  GetStallQuoteResponseQuoteUnitsFromJSONTyped,
  GetStallQuoteResponseQuoteUnitsToJSON,
} from './GetStallQuoteResponseQuoteUnits.ts';

export interface GetStallQuoteResponseQuote {
  street: string;
  spotIndex: number;
  owner: GetStallQuoteResponseQuoteOwner;
  open: boolean;
  units: Array<GetStallQuoteResponseQuoteUnits>;
  quote: CreateStallBookResponseBookingQuote;
  rails: Array<GetStallQuoteResponseQuoteRailsItem>;
  boothKind: GetStallQuoteResponseQuoteBoothKindEnum;
  capacity: number;
  bookable: boolean;
  unbookableReason?: string | null;
}

export enum GetStallQuoteResponseQuoteBoothKindEnum {
  Cart = 'cart',
  Booth = 'booth',
  Pavilion = 'pavilion'
}

export function GetStallQuoteResponseQuoteFromJSON(json: any): GetStallQuoteResponseQuote {
  return GetStallQuoteResponseQuoteFromJSONTyped(json, false);
}

export function GetStallQuoteResponseQuoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallQuoteResponseQuote {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'street': json['street'],
    'spotIndex': json['spotIndex'],
    'owner': GetStallQuoteResponseQuoteOwnerFromJSON(json['owner']),
    'open': json['open'],
    'units': ((json['units'] as Array<any>).map(GetStallQuoteResponseQuoteUnitsFromJSON)),
    'quote': CreateStallBookResponseBookingQuoteFromJSON(json['quote']),
    'rails': ((json['rails'] as Array<any>).map(GetStallQuoteResponseQuoteRailsItemFromJSON)),
    'boothKind': json['boothKind'],
    'capacity': json['capacity'],
    'bookable': json['bookable'],
    'unbookableReason': !exists(json, 'unbookableReason') ? undefined : json['unbookableReason'],
  };
}

export function GetStallQuoteResponseQuoteToJSON(value?: GetStallQuoteResponseQuote | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'street': value.street,
    'spotIndex': value.spotIndex,
    'owner': GetStallQuoteResponseQuoteOwnerToJSON(value.owner),
    'open': value.open,
    'units': ((value.units as Array<any>).map(GetStallQuoteResponseQuoteUnitsToJSON)),
    'quote': CreateStallBookResponseBookingQuoteToJSON(value.quote),
    'rails': ((value.rails as Array<any>).map(GetStallQuoteResponseQuoteRailsItemToJSON)),
    'boothKind': value.boothKind,
    'capacity': value.capacity,
    'bookable': value.bookable,
    'unbookableReason': value.unbookableReason,
  };
}

