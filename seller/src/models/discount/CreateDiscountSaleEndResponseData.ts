import { exists, mapValues } from '../../runtime.ts';
export interface CreateDiscountSaleEndResponseData {
  id: string;
  ended: boolean;
  reverted: number;
}

export function CreateDiscountSaleEndResponseDataFromJSON(json: any): CreateDiscountSaleEndResponseData {
  return CreateDiscountSaleEndResponseDataFromJSONTyped(json, false);
}

export function CreateDiscountSaleEndResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountSaleEndResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'ended': json['ended'],
    'reverted': json['reverted'],
  };
}

export function CreateDiscountSaleEndResponseDataToJSON(value?: CreateDiscountSaleEndResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'ended': value.ended,
    'reverted': value.reverted,
  };
}

