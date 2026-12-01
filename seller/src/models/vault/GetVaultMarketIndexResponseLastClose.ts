import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexResponseLastClose {
  day: string;
  value: number;
  status: string;
}

export function GetVaultMarketIndexResponseLastCloseFromJSON(json: any): GetVaultMarketIndexResponseLastClose {
  return GetVaultMarketIndexResponseLastCloseFromJSONTyped(json, false);
}

export function GetVaultMarketIndexResponseLastCloseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexResponseLastClose {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'value': json['value'],
    'status': json['status'],
  };
}

export function GetVaultMarketIndexResponseLastCloseToJSON(value?: GetVaultMarketIndexResponseLastClose | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'value': value.value,
    'status': value.status,
  };
}

