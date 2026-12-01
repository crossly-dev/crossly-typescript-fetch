import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingShippingResponseInternational {
  offered: boolean;
  excludes: Array<string>;
  importChargesNote: boolean;
}

export function GetBuyerCatalogListingShippingResponseInternationalFromJSON(json: any): GetBuyerCatalogListingShippingResponseInternational {
  return GetBuyerCatalogListingShippingResponseInternationalFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingShippingResponseInternationalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingShippingResponseInternational {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'offered': json['offered'],
    'excludes': json['excludes'],
    'importChargesNote': json['importChargesNote'],
  };
}

export function GetBuyerCatalogListingShippingResponseInternationalToJSON(value?: GetBuyerCatalogListingShippingResponseInternational | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'offered': value.offered,
    'excludes': value.excludes,
    'importChargesNote': value.importChargesNote,
  };
}

