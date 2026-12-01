import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerPurchaseFitRequest {
  fit: CreateBuyerPurchaseFitRequestFitEnum;
}

export enum CreateBuyerPurchaseFitRequestFitEnum {
  Small = 'small',
  Large = 'large',
  TrueToSize = 'true_to_size'
}

export function CreateBuyerPurchaseFitRequestFromJSON(json: any): CreateBuyerPurchaseFitRequest {
  return CreateBuyerPurchaseFitRequestFromJSONTyped(json, false);
}

export function CreateBuyerPurchaseFitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPurchaseFitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fit': json['fit'],
  };
}

export function CreateBuyerPurchaseFitRequestToJSON(value?: CreateBuyerPurchaseFitRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fit': value.fit,
  };
}

