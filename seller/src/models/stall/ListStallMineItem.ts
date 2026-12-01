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
  CreateStallBookResponseBookingUnits,
  CreateStallBookResponseBookingUnitsFromJSON,
  CreateStallBookResponseBookingUnitsFromJSONTyped,
  CreateStallBookResponseBookingUnitsToJSON,
} from './CreateStallBookResponseBookingUnits.ts';
import {
  ListStallMineItemBoothTrimmed,
  ListStallMineItemBoothTrimmedFromJSON,
  ListStallMineItemBoothTrimmedFromJSONTyped,
  ListStallMineItemBoothTrimmedToJSON,
} from './ListStallMineItemBoothTrimmed.ts';
import {
  ListStallMineItemQuote,
  ListStallMineItemQuoteFromJSON,
  ListStallMineItemQuoteFromJSONTyped,
  ListStallMineItemQuoteToJSON,
} from './ListStallMineItemQuote.ts';
import {
  ListStallMineItemStats,
  ListStallMineItemStatsFromJSON,
  ListStallMineItemStatsFromJSONTyped,
  ListStallMineItemStatsToJSON,
} from './ListStallMineItemStats.ts';

export interface ListStallMineItem {
  stats: ListStallMineItemStats;
  upcoming: boolean;
  drawnBooth?: CreateStallBookResponseBookingBooth | null;
  boothTrimmed: Array<ListStallMineItemBoothTrimmed>;
  id: string;
  street: string;
  spotIndex: number;
  unit: ListStallMineItemUnitEnum;
  units: Array<CreateStallBookResponseBookingUnits>;
  startsAt: string;
  endsAt: string;
  status: ListStallMineItemStatusEnum;
  rail: ListStallMineItemRailEnum;
  owner: CreateStallBookResponseBookingOwner;
  quote: ListStallMineItemQuote;
  totalCents: number;
  refundedCents: number;
  cancellable: boolean;
  listingIds: Array<string>;
  boothKind: ListStallMineItemBoothKindEnum;
  capacity: number;
  awning?: ColourPattern | null;
  booth?: CreateStallBookResponseBookingBooth | null;
  sign?: string | null;
  attendant: boolean;
  createdAt: string;
}

export enum ListStallMineItemUnitEnum {
  Day = 'day',
  Event = 'event'
}/**
*/
export enum ListStallMineItemStatusEnum {
  Cancelled = 'cancelled',
  Ended = 'ended',
  Booked = 'booked',
  Folded = 'folded'
}/**
*/
export enum ListStallMineItemRailEnum {
  Card = 'card',
  Cbx = 'cbx',
  Bucks = 'bucks'
}/**
*/
export enum ListStallMineItemBoothKindEnum {
  Cart = 'cart',
  Booth = 'booth',
  Pavilion = 'pavilion'
}

export function ListStallMineItemFromJSON(json: any): ListStallMineItem {
  return ListStallMineItemFromJSONTyped(json, false);
}

export function ListStallMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStallMineItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stats': ListStallMineItemStatsFromJSON(json['stats']),
    'upcoming': json['upcoming'],
    'drawnBooth': !exists(json, 'drawnBooth') ? undefined : CreateStallBookResponseBookingBoothFromJSON(json['drawnBooth']),
    'boothTrimmed': ((json['boothTrimmed'] as Array<any>).map(ListStallMineItemBoothTrimmedFromJSON)),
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
    'quote': ListStallMineItemQuoteFromJSON(json['quote']),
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
    'createdAt': json['createdAt'],
  };
}

export function ListStallMineItemToJSON(value?: ListStallMineItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stats': ListStallMineItemStatsToJSON(value.stats),
    'upcoming': value.upcoming,
    'drawnBooth': CreateStallBookResponseBookingBoothToJSON(value.drawnBooth),
    'boothTrimmed': ((value.boothTrimmed as Array<any>).map(ListStallMineItemBoothTrimmedToJSON)),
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
    'quote': ListStallMineItemQuoteToJSON(value.quote),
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
    'createdAt': value.createdAt,
  };
}

