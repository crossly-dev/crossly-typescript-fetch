import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketNavResponseHoldingsMark {
  cents?: number | null;
  quality: GetVaultMarketNavResponseHoldingsMarkQualityEnum;
  source: string;
  trades: number;
  day?: string | null;
  confidenceBps?: number | null;
}

export enum GetVaultMarketNavResponseHoldingsMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketNavResponseHoldingsMarkFromJSON(json: any): GetVaultMarketNavResponseHoldingsMark {
  return GetVaultMarketNavResponseHoldingsMarkFromJSONTyped(json, false);
}

export function GetVaultMarketNavResponseHoldingsMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketNavResponseHoldingsMark {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'quality': json['quality'],
    'source': json['source'],
    'trades': json['trades'],
    'day': !exists(json, 'day') ? undefined : json['day'],
    'confidenceBps': !exists(json, 'confidenceBps') ? undefined : json['confidenceBps'],
  };
}

export function GetVaultMarketNavResponseHoldingsMarkToJSON(value?: GetVaultMarketNavResponseHoldingsMark | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'quality': value.quality,
    'source': value.source,
    'trades': value.trades,
    'day': value.day,
    'confidenceBps': value.confidenceBps,
  };
}

