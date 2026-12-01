import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionResponseUnderlyings {
  kind: string;
  ref: string;
  name: string;
  markets: number;
}

export function GetVaultMarketPredictionResponseUnderlyingsFromJSON(json: any): GetVaultMarketPredictionResponseUnderlyings {
  return GetVaultMarketPredictionResponseUnderlyingsFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionResponseUnderlyingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionResponseUnderlyings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'ref': json['ref'],
    'name': json['name'],
    'markets': json['markets'],
  };
}

export function GetVaultMarketPredictionResponseUnderlyingsToJSON(value?: GetVaultMarketPredictionResponseUnderlyings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'ref': value.ref,
    'name': value.name,
    'markets': value.markets,
  };
}

