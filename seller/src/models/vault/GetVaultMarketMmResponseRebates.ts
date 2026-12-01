import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMmResponseRebates {
  id: string;
  period: string;
  bookKey: string;
  program: string;
  cents: number;
  status: string;
  paidAt?: string | null;
}

export function GetVaultMarketMmResponseRebatesFromJSON(json: any): GetVaultMarketMmResponseRebates {
  return GetVaultMarketMmResponseRebatesFromJSONTyped(json, false);
}

export function GetVaultMarketMmResponseRebatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmResponseRebates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'period': json['period'],
    'bookKey': json['bookKey'],
    'program': json['program'],
    'cents': json['cents'],
    'status': json['status'],
    'paidAt': !exists(json, 'paidAt') ? undefined : json['paidAt'],
  };
}

export function GetVaultMarketMmResponseRebatesToJSON(value?: GetVaultMarketMmResponseRebates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'period': value.period,
    'bookKey': value.bookKey,
    'program': value.program,
    'cents': value.cents,
    'status': value.status,
    'paidAt': value.paidAt,
  };
}

