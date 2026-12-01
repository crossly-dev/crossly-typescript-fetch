import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketGemRateResponseItemGraders {
  graderSlug: string;
  gemFloor: number;
  n: number;
  gems: number;
  insufficient: boolean;
  rateBps?: number | null;
  band95Bps?: { [key: string]: any; } | null;
}

export function GetVaultMarketGemRateResponseItemGradersFromJSON(json: any): GetVaultMarketGemRateResponseItemGraders {
  return GetVaultMarketGemRateResponseItemGradersFromJSONTyped(json, false);
}

export function GetVaultMarketGemRateResponseItemGradersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGemRateResponseItemGraders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graderSlug': json['graderSlug'],
    'gemFloor': json['gemFloor'],
    'n': json['n'],
    'gems': json['gems'],
    'insufficient': json['insufficient'],
    'rateBps': !exists(json, 'rateBps') ? undefined : json['rateBps'],
    'band95Bps': !exists(json, 'band95Bps') ? undefined : json['band95Bps'],
  };
}

export function GetVaultMarketGemRateResponseItemGradersToJSON(value?: GetVaultMarketGemRateResponseItemGraders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graderSlug': value.graderSlug,
    'gemFloor': value.gemFloor,
    'n': value.n,
    'gems': value.gems,
    'insufficient': value.insufficient,
    'rateBps': value.rateBps,
    'band95Bps': value.band95Bps,
  };
}

