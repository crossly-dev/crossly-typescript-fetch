import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePurchaseRequest {
  productId: string;
}

export function CreateWorldExperiencePurchaseRequestFromJSON(json: any): CreateWorldExperiencePurchaseRequest {
  return CreateWorldExperiencePurchaseRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePurchaseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePurchaseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'productId': json['productId'],
  };
}

export function CreateWorldExperiencePurchaseRequestToJSON(value?: CreateWorldExperiencePurchaseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'productId': value.productId,
  };
}

