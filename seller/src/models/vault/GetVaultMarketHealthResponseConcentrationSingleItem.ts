import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHealthResponseConcentrationSingleItem {
  hhi: number;
  band: GetVaultMarketHealthResponseConcentrationSingleItemBandEnum;
  bandText: string;
  effectiveCount?: number | null;
  largestShareBps: number;
  top: Array<{ [key: string]: any; }>;
}

export enum GetVaultMarketHealthResponseConcentrationSingleItemBandEnum {
  Moderate = 'moderate',
  Spread = 'spread',
  Empty = 'empty',
  Concentrated = 'concentrated'
}

export function GetVaultMarketHealthResponseConcentrationSingleItemFromJSON(json: any): GetVaultMarketHealthResponseConcentrationSingleItem {
  return GetVaultMarketHealthResponseConcentrationSingleItemFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseConcentrationSingleItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseConcentrationSingleItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'hhi': json['hhi'],
    'band': json['band'],
    'bandText': json['bandText'],
    'effectiveCount': !exists(json, 'effectiveCount') ? undefined : json['effectiveCount'],
    'largestShareBps': json['largestShareBps'],
    'top': json['top'],
  };
}

export function GetVaultMarketHealthResponseConcentrationSingleItemToJSON(value?: GetVaultMarketHealthResponseConcentrationSingleItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'hhi': value.hhi,
    'band': value.band,
    'bandText': value.bandText,
    'effectiveCount': value.effectiveCount,
    'largestShareBps': value.largestShareBps,
    'top': value.top,
  };
}

