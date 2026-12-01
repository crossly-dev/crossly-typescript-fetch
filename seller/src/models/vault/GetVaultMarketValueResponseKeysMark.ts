import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketValueResponseKeysMark {
  cents?: number | null;
  quality: GetVaultMarketValueResponseKeysMarkQualityEnum;
  confidenceBps?: number | null;
  asOf?: string | null;
}

export enum GetVaultMarketValueResponseKeysMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketValueResponseKeysMarkFromJSON(json: any): GetVaultMarketValueResponseKeysMark {
  return GetVaultMarketValueResponseKeysMarkFromJSONTyped(json, false);
}

export function GetVaultMarketValueResponseKeysMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValueResponseKeysMark {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'quality': json['quality'],
    'confidenceBps': !exists(json, 'confidenceBps') ? undefined : json['confidenceBps'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
  };
}

export function GetVaultMarketValueResponseKeysMarkToJSON(value?: GetVaultMarketValueResponseKeysMark | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'quality': value.quality,
    'confidenceBps': value.confidenceBps,
    'asOf': value.asOf,
  };
}

