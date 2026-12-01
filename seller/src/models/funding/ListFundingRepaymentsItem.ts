import { exists, mapValues } from '../../runtime.ts';
export interface ListFundingRepaymentsItem {
  id: string;
  source: string;
  amountCents: number;
  appliedCents: number;
  refundedCents: number;
  status: string;
  stripePaymentIntentId?: string | null;
  failure?: string | null;
  createdAt: string;
  settledAt?: string | null;
}

export function ListFundingRepaymentsItemFromJSON(json: any): ListFundingRepaymentsItem {
  return ListFundingRepaymentsItemFromJSONTyped(json, false);
}

export function ListFundingRepaymentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingRepaymentsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'source': json['source'],
    'amountCents': json['amountCents'],
    'appliedCents': json['appliedCents'],
    'refundedCents': json['refundedCents'],
    'status': json['status'],
    'stripePaymentIntentId': !exists(json, 'stripePaymentIntentId') ? undefined : json['stripePaymentIntentId'],
    'failure': !exists(json, 'failure') ? undefined : json['failure'],
    'createdAt': json['createdAt'],
    'settledAt': !exists(json, 'settledAt') ? undefined : json['settledAt'],
  };
}

export function ListFundingRepaymentsItemToJSON(value?: ListFundingRepaymentsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'source': value.source,
    'amountCents': value.amountCents,
    'appliedCents': value.appliedCents,
    'refundedCents': value.refundedCents,
    'status': value.status,
    'stripePaymentIntentId': value.stripePaymentIntentId,
    'failure': value.failure,
    'createdAt': value.createdAt,
    'settledAt': value.settledAt,
  };
}

