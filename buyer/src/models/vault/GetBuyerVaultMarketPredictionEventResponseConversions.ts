import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketPredictionEventResponseConversions {
  split: string;
  merge: string;
  convert: string;
}

export function GetBuyerVaultMarketPredictionEventResponseConversionsFromJSON(json: any): GetBuyerVaultMarketPredictionEventResponseConversions {
  return GetBuyerVaultMarketPredictionEventResponseConversionsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionEventResponseConversionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionEventResponseConversions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'split': json['split'],
    'merge': json['merge'],
    'convert': json['convert'],
  };
}

export function GetBuyerVaultMarketPredictionEventResponseConversionsToJSON(value?: GetBuyerVaultMarketPredictionEventResponseConversions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'split': value.split,
    'merge': value.merge,
    'convert': value.convert,
  };
}

