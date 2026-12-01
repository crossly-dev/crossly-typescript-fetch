import { exists, mapValues } from '../../runtime.ts';
export interface CreateRentalBulkRentableRequest {
  listingIds: Array<string>;
  options?: { [key: string]: any; };
  percentOfPriceBps?: number | null;
}

export function CreateRentalBulkRentableRequestFromJSON(json: any): CreateRentalBulkRentableRequest {
  return CreateRentalBulkRentableRequestFromJSONTyped(json, false);
}

export function CreateRentalBulkRentableRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalBulkRentableRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': json['listingIds'],
    'options': !exists(json, 'options') ? undefined : json['options'],
    'percentOfPriceBps': !exists(json, 'percentOfPriceBps') ? undefined : json['percentOfPriceBps'],
  };
}

export function CreateRentalBulkRentableRequestToJSON(value?: CreateRentalBulkRentableRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingIds': value.listingIds,
    'options': value.options,
    'percentOfPriceBps': value.percentOfPriceBps,
  };
}

