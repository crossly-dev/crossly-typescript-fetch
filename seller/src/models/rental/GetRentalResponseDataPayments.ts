import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalResponseDataPayments {
  crosslyFeeCents?: number | null;
  payoutTiming?: string | null;
  payoutReleasedAt?: string | null;
  rentCents: number;
  cleaningFeeCents: number;
  damageWaiverCents: number;
  shippingCents: number;
  depositCents: number;
  lateFeeCents: number;
  claimCents: number;
  depositRefundedCents: number;
  rentRefundedCents: number;
  buyoutCents?: number | null;
}

export function GetRentalResponseDataPaymentsFromJSON(json: any): GetRentalResponseDataPayments {
  return GetRentalResponseDataPaymentsFromJSONTyped(json, false);
}

export function GetRentalResponseDataPaymentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalResponseDataPayments {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'crosslyFeeCents': !exists(json, 'crosslyFeeCents') ? undefined : json['crosslyFeeCents'],
    'payoutTiming': !exists(json, 'payoutTiming') ? undefined : json['payoutTiming'],
    'payoutReleasedAt': !exists(json, 'payoutReleasedAt') ? undefined : json['payoutReleasedAt'],
    'rentCents': json['rentCents'],
    'cleaningFeeCents': json['cleaningFeeCents'],
    'damageWaiverCents': json['damageWaiverCents'],
    'shippingCents': json['shippingCents'],
    'depositCents': json['depositCents'],
    'lateFeeCents': json['lateFeeCents'],
    'claimCents': json['claimCents'],
    'depositRefundedCents': json['depositRefundedCents'],
    'rentRefundedCents': json['rentRefundedCents'],
    'buyoutCents': !exists(json, 'buyoutCents') ? undefined : json['buyoutCents'],
  };
}

export function GetRentalResponseDataPaymentsToJSON(value?: GetRentalResponseDataPayments | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'crosslyFeeCents': value.crosslyFeeCents,
    'payoutTiming': value.payoutTiming,
    'payoutReleasedAt': value.payoutReleasedAt,
    'rentCents': value.rentCents,
    'cleaningFeeCents': value.cleaningFeeCents,
    'damageWaiverCents': value.damageWaiverCents,
    'shippingCents': value.shippingCents,
    'depositCents': value.depositCents,
    'lateFeeCents': value.lateFeeCents,
    'claimCents': value.claimCents,
    'depositRefundedCents': value.depositRefundedCents,
    'rentRefundedCents': value.rentRefundedCents,
    'buyoutCents': value.buyoutCents,
  };
}

