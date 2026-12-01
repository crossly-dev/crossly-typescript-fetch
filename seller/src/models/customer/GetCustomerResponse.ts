import { exists, mapValues } from '../../runtime.ts';
import {
  GetCustomerResponseContact,
  GetCustomerResponseContactFromJSON,
  GetCustomerResponseContactFromJSONTyped,
  GetCustomerResponseContactToJSON,
} from './GetCustomerResponseContact.ts';
import {
  GetCustomerResponseOrders,
  GetCustomerResponseOrdersFromJSON,
  GetCustomerResponseOrdersFromJSONTyped,
  GetCustomerResponseOrdersToJSON,
} from './GetCustomerResponseOrders.ts';
import {
  GetCustomerResponseProfiles,
  GetCustomerResponseProfilesFromJSON,
  GetCustomerResponseProfilesFromJSONTyped,
  GetCustomerResponseProfilesToJSON,
} from './GetCustomerResponseProfiles.ts';
import {
  GetCustomerResponseStats,
  GetCustomerResponseStatsFromJSON,
  GetCustomerResponseStatsFromJSONTyped,
  GetCustomerResponseStatsToJSON,
} from './GetCustomerResponseStats.ts';

export interface GetCustomerResponse {
  normalizedHandle: string;
  platforms: Array<string>;
  totalOrders: number;
  totalSpent: number;
  orders: Array<GetCustomerResponseOrders>;
  contact: GetCustomerResponseContact;
  profiles: Array<GetCustomerResponseProfiles>;
  stats: GetCustomerResponseStats;
  notes: string;
  notesUpdatedAt?: string | null;
}

export function GetCustomerResponseFromJSON(json: any): GetCustomerResponse {
  return GetCustomerResponseFromJSONTyped(json, false);
}

export function GetCustomerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'normalizedHandle': json['normalizedHandle'],
    'platforms': json['platforms'],
    'totalOrders': json['totalOrders'],
    'totalSpent': json['totalSpent'],
    'orders': ((json['orders'] as Array<any>).map(GetCustomerResponseOrdersFromJSON)),
    'contact': GetCustomerResponseContactFromJSON(json['contact']),
    'profiles': ((json['profiles'] as Array<any>).map(GetCustomerResponseProfilesFromJSON)),
    'stats': GetCustomerResponseStatsFromJSON(json['stats']),
    'notes': json['notes'],
    'notesUpdatedAt': !exists(json, 'notesUpdatedAt') ? undefined : json['notesUpdatedAt'],
  };
}

export function GetCustomerResponseToJSON(value?: GetCustomerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'normalizedHandle': value.normalizedHandle,
    'platforms': value.platforms,
    'totalOrders': value.totalOrders,
    'totalSpent': value.totalSpent,
    'orders': ((value.orders as Array<any>).map(GetCustomerResponseOrdersToJSON)),
    'contact': GetCustomerResponseContactToJSON(value.contact),
    'profiles': ((value.profiles as Array<any>).map(GetCustomerResponseProfilesToJSON)),
    'stats': GetCustomerResponseStatsToJSON(value.stats),
    'notes': value.notes,
    'notesUpdatedAt': value.notesUpdatedAt,
  };
}

