import { exists, mapValues } from '../../runtime.ts';
export interface GetSponsoredAdBillingResponseDataCharges {
  id: string;
  status: GetSponsoredAdBillingResponseDataChargesStatusEnum;
  requestedCents: number;
  chargedCents: number;
  writtenOffCents: number;
  baseUnits?: string | null;
  grantedBaseUnits?: string | null;
  earnedBaseUnits?: string | null;
  centsPerToken?: number | null;
  error?: string | null;
  createdAt: string;
  settledAt?: string | null;
}

export enum GetSponsoredAdBillingResponseDataChargesStatusEnum {
  Partial = 'partial',
  Pending = 'pending',
  Failed = 'failed',
  Paid = 'paid'
}

export function GetSponsoredAdBillingResponseDataChargesFromJSON(json: any): GetSponsoredAdBillingResponseDataCharges {
  return GetSponsoredAdBillingResponseDataChargesFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingResponseDataChargesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataCharges {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'requestedCents': json['requestedCents'],
    'chargedCents': json['chargedCents'],
    'writtenOffCents': json['writtenOffCents'],
    'baseUnits': !exists(json, 'baseUnits') ? undefined : json['baseUnits'],
    'grantedBaseUnits': !exists(json, 'grantedBaseUnits') ? undefined : json['grantedBaseUnits'],
    'earnedBaseUnits': !exists(json, 'earnedBaseUnits') ? undefined : json['earnedBaseUnits'],
    'centsPerToken': !exists(json, 'centsPerToken') ? undefined : json['centsPerToken'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'createdAt': json['createdAt'],
    'settledAt': !exists(json, 'settledAt') ? undefined : json['settledAt'],
  };
}

export function GetSponsoredAdBillingResponseDataChargesToJSON(value?: GetSponsoredAdBillingResponseDataCharges | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'requestedCents': value.requestedCents,
    'chargedCents': value.chargedCents,
    'writtenOffCents': value.writtenOffCents,
    'baseUnits': value.baseUnits,
    'grantedBaseUnits': value.grantedBaseUnits,
    'earnedBaseUnits': value.earnedBaseUnits,
    'centsPerToken': value.centsPerToken,
    'error': value.error,
    'createdAt': value.createdAt,
    'settledAt': value.settledAt,
  };
}

