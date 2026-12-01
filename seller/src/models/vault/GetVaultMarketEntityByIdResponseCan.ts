import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketEntityByIdResponseCan {
  trade: boolean;
  manage: boolean;
  kill: boolean;
  marks: boolean;
  read: boolean;
}

export function GetVaultMarketEntityByIdResponseCanFromJSON(json: any): GetVaultMarketEntityByIdResponseCan {
  return GetVaultMarketEntityByIdResponseCanFromJSONTyped(json, false);
}

export function GetVaultMarketEntityByIdResponseCanFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityByIdResponseCan {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'trade': json['trade'],
    'manage': json['manage'],
    'kill': json['kill'],
    'marks': json['marks'],
    'read': json['read'],
  };
}

export function GetVaultMarketEntityByIdResponseCanToJSON(value?: GetVaultMarketEntityByIdResponseCan | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trade': value.trade,
    'manage': value.manage,
    'kill': value.kill,
    'marks': value.marks,
    'read': value.read,
  };
}

