import { exists, mapValues } from '../../runtime.ts';
import {
  GetRentalInventoryResponseDataRentals,
  GetRentalInventoryResponseDataRentalsFromJSON,
  GetRentalInventoryResponseDataRentalsFromJSONTyped,
  GetRentalInventoryResponseDataRentalsToJSON,
} from './GetRentalInventoryResponseDataRentals.ts';

export interface GetRentalInventoryResponseData {
  inventoryItemId: string;
  /**
   * Units with a renter now (counted in the item's Reserved).
   */
  out: number;
  /**
   * Booked (or asked for) and not out yet.
   */
  upcoming: number;
  /**
   * Back, waiting for inspection or a deposit claim.
   */
  back: number;
  rentals: Array<GetRentalInventoryResponseDataRentals>;
}

export function GetRentalInventoryResponseDataFromJSON(json: any): GetRentalInventoryResponseData {
  return GetRentalInventoryResponseDataFromJSONTyped(json, false);
}

export function GetRentalInventoryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalInventoryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'out': json['out'],
    'upcoming': json['upcoming'],
    'back': json['back'],
    'rentals': ((json['rentals'] as Array<any>).map(GetRentalInventoryResponseDataRentalsFromJSON)),
  };
}

export function GetRentalInventoryResponseDataToJSON(value?: GetRentalInventoryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'out': value.out,
    'upcoming': value.upcoming,
    'back': value.back,
    'rentals': ((value.rentals as Array<any>).map(GetRentalInventoryResponseDataRentalsToJSON)),
  };
}

