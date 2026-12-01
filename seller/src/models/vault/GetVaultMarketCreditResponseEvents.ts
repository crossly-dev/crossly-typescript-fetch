import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketCreditResponseEvents {
  createdAt: string;
  bookedAt?: string | null;
  kind: string;
  cents: number;
  status: string;
  note?: string | null;
}

export function GetVaultMarketCreditResponseEventsFromJSON(json: any): GetVaultMarketCreditResponseEvents {
  return GetVaultMarketCreditResponseEventsFromJSONTyped(json, false);
}

export function GetVaultMarketCreditResponseEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreditResponseEvents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'createdAt': json['createdAt'],
    'bookedAt': !exists(json, 'bookedAt') ? undefined : json['bookedAt'],
    'kind': json['kind'],
    'cents': json['cents'],
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function GetVaultMarketCreditResponseEventsToJSON(value?: GetVaultMarketCreditResponseEvents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'createdAt': value.createdAt,
    'bookedAt': value.bookedAt,
    'kind': value.kind,
    'cents': value.cents,
    'status': value.status,
    'note': value.note,
  };
}

