import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketAutoBuyRequestWants {
  bookKey: string;
  maxPriceCents?: number | null;
}

export function UpdateVaultMarketAutoBuyRequestWantsFromJSON(json: any): UpdateVaultMarketAutoBuyRequestWants {
  return UpdateVaultMarketAutoBuyRequestWantsFromJSONTyped(json, false);
}

export function UpdateVaultMarketAutoBuyRequestWantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketAutoBuyRequestWants {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'maxPriceCents': !exists(json, 'maxPriceCents') ? undefined : json['maxPriceCents'],
  };
}

export function UpdateVaultMarketAutoBuyRequestWantsToJSON(value?: UpdateVaultMarketAutoBuyRequestWants | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'maxPriceCents': value.maxPriceCents,
  };
}

