import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexResponseHistory {
  day: string;
  value: number;
  constituents: number;
  status: string;
}

export function GetVaultMarketIndexResponseHistoryFromJSON(json: any): GetVaultMarketIndexResponseHistory {
  return GetVaultMarketIndexResponseHistoryFromJSONTyped(json, false);
}

export function GetVaultMarketIndexResponseHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexResponseHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'value': json['value'],
    'constituents': json['constituents'],
    'status': json['status'],
  };
}

export function GetVaultMarketIndexResponseHistoryToJSON(value?: GetVaultMarketIndexResponseHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'value': value.value,
    'constituents': value.constituents,
    'status': value.status,
  };
}

