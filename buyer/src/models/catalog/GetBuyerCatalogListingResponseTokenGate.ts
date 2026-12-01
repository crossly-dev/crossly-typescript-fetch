import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingResponseTokenGate {
  collectionIds: Array<string>;
  unlocked: boolean;
}

export function GetBuyerCatalogListingResponseTokenGateFromJSON(json: any): GetBuyerCatalogListingResponseTokenGate {
  return GetBuyerCatalogListingResponseTokenGateFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingResponseTokenGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingResponseTokenGate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'collectionIds': json['collectionIds'],
    'unlocked': json['unlocked'],
  };
}

export function GetBuyerCatalogListingResponseTokenGateToJSON(value?: GetBuyerCatalogListingResponseTokenGate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'collectionIds': value.collectionIds,
    'unlocked': value.unlocked,
  };
}

