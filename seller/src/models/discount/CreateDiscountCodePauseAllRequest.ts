import { exists, mapValues } from '../../runtime.ts';
export interface CreateDiscountCodePauseAllRequest {
  paused: boolean;
}

export function CreateDiscountCodePauseAllRequestFromJSON(json: any): CreateDiscountCodePauseAllRequest {
  return CreateDiscountCodePauseAllRequestFromJSONTyped(json, false);
}

export function CreateDiscountCodePauseAllRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodePauseAllRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paused': json['paused'],
  };
}

export function CreateDiscountCodePauseAllRequestToJSON(value?: CreateDiscountCodePauseAllRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paused': value.paused,
  };
}

