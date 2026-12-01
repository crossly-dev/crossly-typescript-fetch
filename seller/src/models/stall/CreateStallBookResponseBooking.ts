import { exists, mapValues } from '../../runtime.ts';
import {
  ColourPattern,
  ColourPatternFromJSON,
  ColourPatternFromJSONTyped,
  ColourPatternToJSON,
} from '../common/ColourPattern.ts';
import {
  CreateStallBookResponseBookingBooth,
  CreateStallBookResponseBookingBoothFromJSON,
  CreateStallBookResponseBookingBoothFromJSONTyped,
  CreateStallBookResponseBookingBoothToJSON,
} from './CreateStallBookResponseBookingBooth.ts';
import {
  CreateStallBookResponseBookingOwner,
  CreateStallBookResponseBookingOwnerFromJSON,
  CreateStallBookResponseBookingOwnerFromJSONTyped,
  CreateStallBookResponseBookingOwnerToJSON,
} from './CreateStallBookResponseBookingOwner.ts';
import {
  CreateStallBookResponseBookingQuote,
  CreateStallBookResponseBookingQuoteFromJSON,
  CreateStallBookResponseBookingQuoteFromJSONTyped,
  CreateStallBookResponseBookingQuoteToJSON,
} from './CreateStallBookResponseBookingQuote.ts';
import {
  CreateStallBookResponseBookingStats,
  CreateStallBookResponseBookingStatsFromJSON,
  CreateStallBookResponseBookingStatsFromJSONTyped,
  CreateStallBookResponseBookingStatsToJSON,
} from './CreateStallBookResponseBookingStats.ts';
import {
  CreateStallBookResponseBookingUnits,
  CreateStallBookResponseBookingUnitsFromJSON,
  CreateStallBookResponseBookingUnitsFromJSONTyped,
  CreateStallBookResponseBookingUnitsToJSON,
} from './CreateStallBookResponseBookingUnits.ts';

export interface CreateStallBookResponseBooking {
  id: string;
  street: string;
  spotIndex: number;
  unit: CreateStallBookResponseBookingUnitEnum;
  units: Array<CreateStallBookResponseBookingUnits>;
  startsAt: string;
  endsAt: string;
  status: CreateStallBookResponseBookingStatusEnum;
  rail: CreateStallBookResponseBookingRailEnum;
  owner: CreateStallBookResponseBookingOwner;
  quote: CreateStallBookResponseBookingQuote;
  totalCents: number;
  refundedCents: number;
  cancellable: boolean;
  listingIds: Array<string>;
  boothKind: CreateStallBookResponseBookingBoothKindEnum;
  capacity: number;
  awning?: ColourPattern | null;
  booth?: CreateStallBookResponseBookingBooth | null;
  sign?: string | null;
  attendant: boolean;
  stats: CreateStallBookResponseBookingStats;
  createdAt: string;
}

export enum CreateStallBookResponseBookingUnitEnum {
  Day = 'day',
  Event = 'event'
}/**
*/
export enum CreateStallBookResponseBookingStatusEnum {
  Cancelled = 'cancelled',
  Ended = 'ended',
  Booked = 'booked',
  Folded = 'folded'
}/**
*/
export enum CreateStallBookResponseBookingRailEnum {
  Card = 'card',
  Cbx = 'cbx',
  Bucks = 'bucks'
}/**
*/
export enum CreateStallBookResponseBookingBoothKindEnum {
  Cart = 'cart',
  Booth = 'booth',
  Pavilion = 'pavilion'
}

export function CreateStallBookResponseBookingFromJSON(json: any): CreateStallBookResponseBooking {
  return CreateStallBookResponseBookingFromJSONTyped(json, false);
}

export function CreateStallBookResponseBookingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStallBookResponseBooking {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'street': json['street'],
    'spotIndex': json['spotIndex'],
    'unit': json['unit'],
    'units': ((json['units'] as Array<any>).map(CreateStallBookResponseBookingUnitsFromJSON)),
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'status': json['status'],
    'rail': json['rail'],
    'owner': CreateStallBookResponseBookingOwnerFromJSON(json['owner']),
    'quote': CreateStallBookResponseBookingQuoteFromJSON(json['quote']),
    'totalCents': json['totalCents'],
    'refundedCents': json['refundedCents'],
    'cancellable': json['cancellable'],
    'listingIds': json['listingIds'],
    'boothKind': json['boothKind'],
    'capacity': json['capacity'],
    'awning': !exists(json, 'awning') ? undefined : ColourPatternFromJSON(json['awning']),
    'booth': !exists(json, 'booth') ? undefined : CreateStallBookResponseBookingBoothFromJSON(json['booth']),
    'sign': !exists(json, 'sign') ? undefined : json['sign'],
    'attendant': json['attendant'],
    'stats': CreateStallBookResponseBookingStatsFromJSON(json['stats']),
    'createdAt': json['createdAt'],
  };
}

export function CreateStallBookResponseBookingToJSON(value?: CreateStallBookResponseBooking | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'street': value.street,
    'spotIndex': value.spotIndex,
    'unit': value.unit,
    'units': ((value.units as Array<any>).map(CreateStallBookResponseBookingUnitsToJSON)),
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'status': value.status,
    'rail': value.rail,
    'owner': CreateStallBookResponseBookingOwnerToJSON(value.owner),
    'quote': CreateStallBookResponseBookingQuoteToJSON(value.quote),
    'totalCents': value.totalCents,
    'refundedCents': value.refundedCents,
    'cancellable': value.cancellable,
    'listingIds': value.listingIds,
    'boothKind': value.boothKind,
    'capacity': value.capacity,
    'awning': ColourPatternToJSON(value.awning),
    'booth': CreateStallBookResponseBookingBoothToJSON(value.booth),
    'sign': value.sign,
    'attendant': value.attendant,
    'stats': CreateStallBookResponseBookingStatsToJSON(value.stats),
    'createdAt': value.createdAt,
  };
}

