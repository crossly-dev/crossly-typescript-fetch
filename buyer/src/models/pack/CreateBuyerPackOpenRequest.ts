import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerPackOpenRequest {
  confirmAdult: boolean;
  paymentMethodId?: string;
}

export function CreateBuyerPackOpenRequestFromJSON(json: any): CreateBuyerPackOpenRequest {
  return CreateBuyerPackOpenRequestFromJSONTyped(json, false);
}

export function CreateBuyerPackOpenRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPackOpenRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'confirmAdult': json['confirmAdult'],
    'paymentMethodId': !exists(json, 'paymentMethodId') ? undefined : json['paymentMethodId'],
  };
}

export function CreateBuyerPackOpenRequestToJSON(value?: CreateBuyerPackOpenRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'confirmAdult': value.confirmAdult,
    'paymentMethodId': value.paymentMethodId,
  };
}

