import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGameStoreCheckoutResponseData {
  clientSecret: string;
  paymentIntentId: string;
  /**
   * What the SKU costs, priced here and never by the caller.
   */
  priceCents: number;
  currency: string;
}

export function CreateWorldGameStoreCheckoutResponseDataFromJSON(json: any): CreateWorldGameStoreCheckoutResponseData {
  return CreateWorldGameStoreCheckoutResponseDataFromJSONTyped(json, false);
}

export function CreateWorldGameStoreCheckoutResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameStoreCheckoutResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'clientSecret': json['clientSecret'],
    'paymentIntentId': json['paymentIntentId'],
    'priceCents': json['priceCents'],
    'currency': json['currency'],
  };
}

export function CreateWorldGameStoreCheckoutResponseDataToJSON(value?: CreateWorldGameStoreCheckoutResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'clientSecret': value.clientSecret,
    'paymentIntentId': value.paymentIntentId,
    'priceCents': value.priceCents,
    'currency': value.currency,
  };
}

