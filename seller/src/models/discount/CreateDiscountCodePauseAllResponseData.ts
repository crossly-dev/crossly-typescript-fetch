import { exists, mapValues } from '../../runtime.ts';
export interface CreateDiscountCodePauseAllResponseData {
  changed: number;
}

export function CreateDiscountCodePauseAllResponseDataFromJSON(json: any): CreateDiscountCodePauseAllResponseData {
  return CreateDiscountCodePauseAllResponseDataFromJSONTyped(json, false);
}

export function CreateDiscountCodePauseAllResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodePauseAllResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'changed': json['changed'],
  };
}

export function CreateDiscountCodePauseAllResponseDataToJSON(value?: CreateDiscountCodePauseAllResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'changed': value.changed,
  };
}

