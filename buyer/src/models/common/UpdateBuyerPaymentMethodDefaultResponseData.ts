import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerPaymentMethodDefaultResponseData {
  id: string;
  isDefault: boolean;
}

export function UpdateBuyerPaymentMethodDefaultResponseDataFromJSON(json: any): UpdateBuyerPaymentMethodDefaultResponseData {
  return UpdateBuyerPaymentMethodDefaultResponseDataFromJSONTyped(json, false);
}

export function UpdateBuyerPaymentMethodDefaultResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerPaymentMethodDefaultResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'isDefault': json['isDefault'],
  };
}

export function UpdateBuyerPaymentMethodDefaultResponseDataToJSON(value?: UpdateBuyerPaymentMethodDefaultResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'isDefault': value.isDefault,
  };
}

