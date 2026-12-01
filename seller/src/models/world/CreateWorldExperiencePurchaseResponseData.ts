import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePurchaseResponseData {
  intentId: string;
  checkoutPath: string;
  priceCents: number;
  taxCents: number;
  totalCents: number;
  currency: string;
}

export function CreateWorldExperiencePurchaseResponseDataFromJSON(json: any): CreateWorldExperiencePurchaseResponseData {
  return CreateWorldExperiencePurchaseResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePurchaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePurchaseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'intentId': json['intentId'],
    'checkoutPath': json['checkoutPath'],
    'priceCents': json['priceCents'],
    'taxCents': json['taxCents'],
    'totalCents': json['totalCents'],
    'currency': json['currency'],
  };
}

export function CreateWorldExperiencePurchaseResponseDataToJSON(value?: CreateWorldExperiencePurchaseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'intentId': value.intentId,
    'checkoutPath': value.checkoutPath,
    'priceCents': value.priceCents,
    'taxCents': value.taxCents,
    'totalCents': value.totalCents,
    'currency': value.currency,
  };
}

