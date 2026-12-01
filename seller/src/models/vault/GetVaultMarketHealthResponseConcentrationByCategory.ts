import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHealthResponseConcentrationByCategory {
  groups: Array<{ [key: string]: any; }>;
  hhi: number;
  band: GetVaultMarketHealthResponseConcentrationByCategoryBandEnum;
  effectiveCount?: number | null;
  largestShareBps: number;
}

export enum GetVaultMarketHealthResponseConcentrationByCategoryBandEnum {
  Moderate = 'moderate',
  Spread = 'spread',
  Empty = 'empty',
  Concentrated = 'concentrated'
}

export function GetVaultMarketHealthResponseConcentrationByCategoryFromJSON(json: any): GetVaultMarketHealthResponseConcentrationByCategory {
  return GetVaultMarketHealthResponseConcentrationByCategoryFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseConcentrationByCategoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseConcentrationByCategory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'groups': json['groups'],
    'hhi': json['hhi'],
    'band': json['band'],
    'effectiveCount': !exists(json, 'effectiveCount') ? undefined : json['effectiveCount'],
    'largestShareBps': json['largestShareBps'],
  };
}

export function GetVaultMarketHealthResponseConcentrationByCategoryToJSON(value?: GetVaultMarketHealthResponseConcentrationByCategory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'groups': value.groups,
    'hhi': value.hhi,
    'band': value.band,
    'effectiveCount': value.effectiveCount,
    'largestShareBps': value.largestShareBps,
  };
}

