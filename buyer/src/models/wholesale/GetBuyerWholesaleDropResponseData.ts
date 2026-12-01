import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerWholesaleDropResponseDataListings,
  GetBuyerWholesaleDropResponseDataListingsFromJSON,
  GetBuyerWholesaleDropResponseDataListingsFromJSONTyped,
  GetBuyerWholesaleDropResponseDataListingsToJSON,
} from './GetBuyerWholesaleDropResponseDataListings.ts';
import {
  GetBuyerWholesaleDropResponseDataReservations,
  GetBuyerWholesaleDropResponseDataReservationsFromJSON,
  GetBuyerWholesaleDropResponseDataReservationsFromJSONTyped,
  GetBuyerWholesaleDropResponseDataReservationsToJSON,
} from './GetBuyerWholesaleDropResponseDataReservations.ts';
import {
  ListBuyerWholesaleDropsItem,
  ListBuyerWholesaleDropsItemFromJSON,
  ListBuyerWholesaleDropsItemFromJSONTyped,
  ListBuyerWholesaleDropsItemToJSON,
} from './ListBuyerWholesaleDropsItem.ts';

export interface GetBuyerWholesaleDropResponseData {
  drop: ListBuyerWholesaleDropsItem;
  listings: Array<GetBuyerWholesaleDropResponseDataListings>;
  reservations: Array<GetBuyerWholesaleDropResponseDataReservations>;
  reservedUnits: number;
}

export function GetBuyerWholesaleDropResponseDataFromJSON(json: any): GetBuyerWholesaleDropResponseData {
  return GetBuyerWholesaleDropResponseDataFromJSONTyped(json, false);
}

export function GetBuyerWholesaleDropResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleDropResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'drop': ListBuyerWholesaleDropsItemFromJSON(json['drop']),
    'listings': ((json['listings'] as Array<any>).map(GetBuyerWholesaleDropResponseDataListingsFromJSON)),
    'reservations': ((json['reservations'] as Array<any>).map(GetBuyerWholesaleDropResponseDataReservationsFromJSON)),
    'reservedUnits': json['reservedUnits'],
  };
}

export function GetBuyerWholesaleDropResponseDataToJSON(value?: GetBuyerWholesaleDropResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'drop': ListBuyerWholesaleDropsItemToJSON(value.drop),
    'listings': ((value.listings as Array<any>).map(GetBuyerWholesaleDropResponseDataListingsToJSON)),
    'reservations': ((value.reservations as Array<any>).map(GetBuyerWholesaleDropResponseDataReservationsToJSON)),
    'reservedUnits': value.reservedUnits,
  };
}

