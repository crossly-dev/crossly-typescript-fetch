import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketStatementResponseMonths {
  month: string;
  frozen: boolean;
  hash?: string | null;
  current: boolean;
}

export function GetVaultMarketStatementResponseMonthsFromJSON(json: any): GetVaultMarketStatementResponseMonths {
  return GetVaultMarketStatementResponseMonthsFromJSONTyped(json, false);
}

export function GetVaultMarketStatementResponseMonthsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketStatementResponseMonths {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'month': json['month'],
    'frozen': json['frozen'],
    'hash': !exists(json, 'hash') ? undefined : json['hash'],
    'current': json['current'],
  };
}

export function GetVaultMarketStatementResponseMonthsToJSON(value?: GetVaultMarketStatementResponseMonths | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'month': value.month,
    'frozen': value.frozen,
    'hash': value.hash,
    'current': value.current,
  };
}

