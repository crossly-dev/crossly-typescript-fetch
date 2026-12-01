import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingRentalResponseDataOptionsPickup {
  enabled: boolean;
  address?: string | null;
  windows?: string | null;
}

export function GetBuyerCatalogListingRentalResponseDataOptionsPickupFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsPickup {
  return GetBuyerCatalogListingRentalResponseDataOptionsPickupFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingRentalResponseDataOptionsPickupFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsPickup {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'address': !exists(json, 'address') ? undefined : json['address'],
    'windows': !exists(json, 'windows') ? undefined : json['windows'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataOptionsPickupToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsPickup | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'address': value.address,
    'windows': value.windows,
  };
}

