import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerGiftCardResponseData {
  giftCardId: string;
  paymentIntentId: string;
  clientSecret: string;
  amountCents: number;
  currency: string;
  status: string;
  deliverAt: string;
  expiresAt: string;
}

export function CreateBuyerGiftCardResponseDataFromJSON(json: any): CreateBuyerGiftCardResponseData {
  return CreateBuyerGiftCardResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerGiftCardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGiftCardResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'giftCardId': json['giftCardId'],
    'paymentIntentId': json['paymentIntentId'],
    'clientSecret': json['clientSecret'],
    'amountCents': json['amountCents'],
    'currency': json['currency'],
    'status': json['status'],
    'deliverAt': json['deliverAt'],
    'expiresAt': json['expiresAt'],
  };
}

export function CreateBuyerGiftCardResponseDataToJSON(value?: CreateBuyerGiftCardResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'giftCardId': value.giftCardId,
    'paymentIntentId': value.paymentIntentId,
    'clientSecret': value.clientSecret,
    'amountCents': value.amountCents,
    'currency': value.currency,
    'status': value.status,
    'deliverAt': value.deliverAt,
    'expiresAt': value.expiresAt,
  };
}

