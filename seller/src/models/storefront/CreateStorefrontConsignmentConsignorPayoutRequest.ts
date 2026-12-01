import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontConsignmentConsignorPayoutRequest {
  amountCents: number;
  method?: CreateStorefrontConsignmentConsignorPayoutRequestMethodEnum;
  /**
   * The Stripe transfer (tr_…) when the money went through Stripe Connect.
   */
  stripeTransferId?: string | null;
  note?: string | null;
  paidAt?: string;
}

export enum CreateStorefrontConsignmentConsignorPayoutRequestMethodEnum {
  Manual = 'manual',
  StripeConnectTransfer = 'stripe_connect_transfer'
}

export function CreateStorefrontConsignmentConsignorPayoutRequestFromJSON(json: any): CreateStorefrontConsignmentConsignorPayoutRequest {
  return CreateStorefrontConsignmentConsignorPayoutRequestFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentConsignorPayoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorPayoutRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'method': !exists(json, 'method') ? undefined : json['method'],
    'stripeTransferId': !exists(json, 'stripeTransferId') ? undefined : json['stripeTransferId'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'paidAt': !exists(json, 'paidAt') ? undefined : json['paidAt'],
  };
}

export function CreateStorefrontConsignmentConsignorPayoutRequestToJSON(value?: CreateStorefrontConsignmentConsignorPayoutRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
    'method': value.method,
    'stripeTransferId': value.stripeTransferId,
    'note': value.note,
    'paidAt': value.paidAt,
  };
}

