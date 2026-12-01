import { exists, mapValues } from '../../runtime.ts';
export interface CreateDiscountCodeGenerateResponseData {
  batchId: string;
  generated: number;
}

export function CreateDiscountCodeGenerateResponseDataFromJSON(json: any): CreateDiscountCodeGenerateResponseData {
  return CreateDiscountCodeGenerateResponseDataFromJSONTyped(json, false);
}

export function CreateDiscountCodeGenerateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeGenerateResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'batchId': json['batchId'],
    'generated': json['generated'],
  };
}

export function CreateDiscountCodeGenerateResponseDataToJSON(value?: CreateDiscountCodeGenerateResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'batchId': value.batchId,
    'generated': value.generated,
  };
}

