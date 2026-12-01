import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPoolResponseUnstakeQueue {
  stakes: number;
  cents: number;
  dueStakes: number;
  dueCents: number;
}

export function GetVaultMarketPoolResponseUnstakeQueueFromJSON(json: any): GetVaultMarketPoolResponseUnstakeQueue {
  return GetVaultMarketPoolResponseUnstakeQueueFromJSONTyped(json, false);
}

export function GetVaultMarketPoolResponseUnstakeQueueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPoolResponseUnstakeQueue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stakes': json['stakes'],
    'cents': json['cents'],
    'dueStakes': json['dueStakes'],
    'dueCents': json['dueCents'],
  };
}

export function GetVaultMarketPoolResponseUnstakeQueueToJSON(value?: GetVaultMarketPoolResponseUnstakeQueue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stakes': value.stakes,
    'cents': value.cents,
    'dueStakes': value.dueStakes,
    'dueCents': value.dueCents,
  };
}

