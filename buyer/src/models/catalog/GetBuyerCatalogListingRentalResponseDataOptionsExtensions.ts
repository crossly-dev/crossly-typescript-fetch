import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingRentalResponseDataOptionsExtensions {
  allowed: boolean;
  perDayCents?: number | null;
  autoApprove: boolean;
}

export function GetBuyerCatalogListingRentalResponseDataOptionsExtensionsFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsExtensions {
  return GetBuyerCatalogListingRentalResponseDataOptionsExtensionsFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingRentalResponseDataOptionsExtensionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsExtensions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'allowed': json['allowed'],
    'perDayCents': !exists(json, 'perDayCents') ? undefined : json['perDayCents'],
    'autoApprove': json['autoApprove'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataOptionsExtensionsToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsExtensions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'allowed': value.allowed,
    'perDayCents': value.perDayCents,
    'autoApprove': value.autoApprove,
  };
}

