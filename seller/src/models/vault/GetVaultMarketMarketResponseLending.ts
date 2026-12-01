import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMarketResponseLending {
  stock: number;
  lent: number;
  lendable: number;
  room: number;
  utilBps: number;
  aprBps: number;
}

export function GetVaultMarketMarketResponseLendingFromJSON(json: any): GetVaultMarketMarketResponseLending {
  return GetVaultMarketMarketResponseLendingFromJSONTyped(json, false);
}

export function GetVaultMarketMarketResponseLendingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketResponseLending {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stock': json['stock'],
    'lent': json['lent'],
    'lendable': json['lendable'],
    'room': json['room'],
    'utilBps': json['utilBps'],
    'aprBps': json['aprBps'],
  };
}

export function GetVaultMarketMarketResponseLendingToJSON(value?: GetVaultMarketMarketResponseLending | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stock': value.stock,
    'lent': value.lent,
    'lendable': value.lendable,
    'room': value.room,
    'utilBps': value.utilBps,
    'aprBps': value.aprBps,
  };
}

