import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerAuctionPayResponseData {
  paid: boolean;
  /**
   * Stripe PaymentIntent client secret — confirm it with Stripe on the buyer's device.
   */
  clientSecret?: string | null;
  paymentIntentId?: string | null;
  amountCents?: number | null;
}

export function CreateBuyerAuctionPayResponseDataFromJSON(json: any): CreateBuyerAuctionPayResponseData {
  return CreateBuyerAuctionPayResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerAuctionPayResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionPayResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paid': json['paid'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'paymentIntentId': !exists(json, 'paymentIntentId') ? undefined : json['paymentIntentId'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
  };
}

export function CreateBuyerAuctionPayResponseDataToJSON(value?: CreateBuyerAuctionPayResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paid': value.paid,
    'clientSecret': value.clientSecret,
    'paymentIntentId': value.paymentIntentId,
    'amountCents': value.amountCents,
  };
}

