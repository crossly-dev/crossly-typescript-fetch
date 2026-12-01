import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontConsignmentConsignorPayoutResponseData {
  id: string;
  amountCents: number;
  method: CreateStorefrontConsignmentConsignorPayoutResponseDataMethodEnum;
  note?: string | null;
  paidAt: string;
  stripeTransferId?: string | null;
}

export enum CreateStorefrontConsignmentConsignorPayoutResponseDataMethodEnum {
  Manual = 'manual',
  StripeConnectTransfer = 'stripe_connect_transfer'
}

export function CreateStorefrontConsignmentConsignorPayoutResponseDataFromJSON(json: any): CreateStorefrontConsignmentConsignorPayoutResponseData {
  return CreateStorefrontConsignmentConsignorPayoutResponseDataFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentConsignorPayoutResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorPayoutResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'amountCents': json['amountCents'],
    'method': json['method'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'paidAt': json['paidAt'],
    'stripeTransferId': !exists(json, 'stripeTransferId') ? undefined : json['stripeTransferId'],
  };
}

export function CreateStorefrontConsignmentConsignorPayoutResponseDataToJSON(value?: CreateStorefrontConsignmentConsignorPayoutResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'amountCents': value.amountCents,
    'method': value.method,
    'note': value.note,
    'paidAt': value.paidAt,
    'stripeTransferId': value.stripeTransferId,
  };
}

