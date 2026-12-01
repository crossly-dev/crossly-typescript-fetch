import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerPaymentMethodsItem {
  id: string;
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
  isDefault: boolean;
}

export function ListBuyerPaymentMethodsItemFromJSON(json: any): ListBuyerPaymentMethodsItem {
  return ListBuyerPaymentMethodsItemFromJSONTyped(json, false);
}

export function ListBuyerPaymentMethodsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPaymentMethodsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'brand': json['brand'],
    'last4': json['last4'],
    'expMonth': json['expMonth'],
    'expYear': json['expYear'],
    'isDefault': json['isDefault'],
  };
}

export function ListBuyerPaymentMethodsItemToJSON(value?: ListBuyerPaymentMethodsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'brand': value.brand,
    'last4': value.last4,
    'expMonth': value.expMonth,
    'expYear': value.expYear,
    'isDefault': value.isDefault,
  };
}

