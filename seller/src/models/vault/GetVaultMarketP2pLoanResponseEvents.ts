import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketP2pLoanResponseEvents {
  createdAt: string;
  bookedAt?: string | null;
  id: string;
  kind: GetVaultMarketP2pLoanResponseEventsKindEnum;
  cents: number;
  interestCents: number;
  status: string;
  note?: string | null;
}

export enum GetVaultMarketP2pLoanResponseEventsKindEnum {
  Fund = 'fund',
  Repay = 'repay',
  Refinance = 'refinance'
}

export function GetVaultMarketP2pLoanResponseEventsFromJSON(json: any): GetVaultMarketP2pLoanResponseEvents {
  return GetVaultMarketP2pLoanResponseEventsFromJSONTyped(json, false);
}

export function GetVaultMarketP2pLoanResponseEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pLoanResponseEvents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'createdAt': json['createdAt'],
    'bookedAt': !exists(json, 'bookedAt') ? undefined : json['bookedAt'],
    'id': json['id'],
    'kind': json['kind'],
    'cents': json['cents'],
    'interestCents': json['interestCents'],
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function GetVaultMarketP2pLoanResponseEventsToJSON(value?: GetVaultMarketP2pLoanResponseEvents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'createdAt': value.createdAt,
    'bookedAt': value.bookedAt,
    'id': value.id,
    'kind': value.kind,
    'cents': value.cents,
    'interestCents': value.interestCents,
    'status': value.status,
    'note': value.note,
  };
}

