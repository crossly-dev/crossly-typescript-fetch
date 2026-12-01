import { exists, mapValues } from '../../runtime.ts';
export interface FundingPoolResponseDataUnstakeRequests {
  id: string;
  shares: string;
  status: FundingPoolResponseDataUnstakeRequestsStatusEnum;
  requestedAt: string;
  paidBaseUnits?: string | null;
  paidAt?: string | null;
}

export enum FundingPoolResponseDataUnstakeRequestsStatusEnum {
  Cancelled = 'cancelled',
  Queued = 'queued',
  Paid = 'paid'
}

export function FundingPoolResponseDataUnstakeRequestsFromJSON(json: any): FundingPoolResponseDataUnstakeRequests {
  return FundingPoolResponseDataUnstakeRequestsFromJSONTyped(json, false);
}

export function FundingPoolResponseDataUnstakeRequestsFromJSONTyped(json: any, ignoreDiscriminator: boolean): FundingPoolResponseDataUnstakeRequests {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'shares': json['shares'],
    'status': json['status'],
    'requestedAt': json['requestedAt'],
    'paidBaseUnits': !exists(json, 'paidBaseUnits') ? undefined : json['paidBaseUnits'],
    'paidAt': !exists(json, 'paidAt') ? undefined : json['paidAt'],
  };
}

export function FundingPoolResponseDataUnstakeRequestsToJSON(value?: FundingPoolResponseDataUnstakeRequests | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'shares': value.shares,
    'status': value.status,
    'requestedAt': value.requestedAt,
    'paidBaseUnits': value.paidBaseUnits,
    'paidAt': value.paidAt,
  };
}

