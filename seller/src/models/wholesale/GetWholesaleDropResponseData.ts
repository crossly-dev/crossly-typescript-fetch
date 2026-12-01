import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleDropResponseDataReservations,
  GetWholesaleDropResponseDataReservationsFromJSON,
  GetWholesaleDropResponseDataReservationsFromJSONTyped,
  GetWholesaleDropResponseDataReservationsToJSON,
} from './GetWholesaleDropResponseDataReservations.ts';
import {
  ListBrandDropListingsItem,
  ListBrandDropListingsItemFromJSON,
  ListBrandDropListingsItemFromJSONTyped,
  ListBrandDropListingsItemToJSON,
} from '../brand/ListBrandDropListingsItem.ts';
import {
  ListWholesaleDropsItem,
  ListWholesaleDropsItemFromJSON,
  ListWholesaleDropsItemFromJSONTyped,
  ListWholesaleDropsItemToJSON,
} from './ListWholesaleDropsItem.ts';

export interface GetWholesaleDropResponseData {
  drop: ListWholesaleDropsItem;
  listings: Array<ListBrandDropListingsItem>;
  reservations: Array<GetWholesaleDropResponseDataReservations>;
}

export function GetWholesaleDropResponseDataFromJSON(json: any): GetWholesaleDropResponseData {
  return GetWholesaleDropResponseDataFromJSONTyped(json, false);
}

export function GetWholesaleDropResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleDropResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'drop': ListWholesaleDropsItemFromJSON(json['drop']),
    'listings': ((json['listings'] as Array<any>).map(ListBrandDropListingsItemFromJSON)),
    'reservations': ((json['reservations'] as Array<any>).map(GetWholesaleDropResponseDataReservationsFromJSON)),
  };
}

export function GetWholesaleDropResponseDataToJSON(value?: GetWholesaleDropResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'drop': ListWholesaleDropsItemToJSON(value.drop),
    'listings': ((value.listings as Array<any>).map(ListBrandDropListingsItemToJSON)),
    'reservations': ((value.reservations as Array<any>).map(GetWholesaleDropResponseDataReservationsToJSON)),
  };
}

