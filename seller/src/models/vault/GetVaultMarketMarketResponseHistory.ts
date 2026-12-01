import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMarketResponseHistory {
  day: string;
  cents?: number | null;
  quality: GetVaultMarketMarketResponseHistoryQualityEnum;
}

export enum GetVaultMarketMarketResponseHistoryQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketMarketResponseHistoryFromJSON(json: any): GetVaultMarketMarketResponseHistory {
  return GetVaultMarketMarketResponseHistoryFromJSONTyped(json, false);
}

export function GetVaultMarketMarketResponseHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketResponseHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'quality': json['quality'],
  };
}

export function GetVaultMarketMarketResponseHistoryToJSON(value?: GetVaultMarketMarketResponseHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'cents': value.cents,
    'quality': value.quality,
  };
}

