import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketUnitStoryResponseStats {
  owners: number;
  sales: number;
  lastSaleCents?: number | null;
  daysInVault?: number | null;
}

export function GetVaultMarketUnitStoryResponseStatsFromJSON(json: any): GetVaultMarketUnitStoryResponseStats {
  return GetVaultMarketUnitStoryResponseStatsFromJSONTyped(json, false);
}

export function GetVaultMarketUnitStoryResponseStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'owners': json['owners'],
    'sales': json['sales'],
    'lastSaleCents': !exists(json, 'lastSaleCents') ? undefined : json['lastSaleCents'],
    'daysInVault': !exists(json, 'daysInVault') ? undefined : json['daysInVault'],
  };
}

export function GetVaultMarketUnitStoryResponseStatsToJSON(value?: GetVaultMarketUnitStoryResponseStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'owners': value.owners,
    'sales': value.sales,
    'lastSaleCents': value.lastSaleCents,
    'daysInVault': value.daysInVault,
  };
}

