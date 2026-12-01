import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductionRunPurchaseRequest {
  paymentRef?: string | null;
}

export function CreateProductionRunPurchaseRequestFromJSON(json: any): CreateProductionRunPurchaseRequest {
  return CreateProductionRunPurchaseRequestFromJSONTyped(json, false);
}

export function CreateProductionRunPurchaseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionRunPurchaseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paymentRef': !exists(json, 'paymentRef') ? undefined : json['paymentRef'],
  };
}

export function CreateProductionRunPurchaseRequestToJSON(value?: CreateProductionRunPurchaseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paymentRef': value.paymentRef,
  };
}

