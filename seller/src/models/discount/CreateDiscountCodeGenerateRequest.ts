import { exists, mapValues } from '../../runtime.ts';
export interface CreateDiscountCodeGenerateRequest {
  count: number;
  prefix?: string;
  length?: number;
}

export function CreateDiscountCodeGenerateRequestFromJSON(json: any): CreateDiscountCodeGenerateRequest {
  return CreateDiscountCodeGenerateRequestFromJSONTyped(json, false);
}

export function CreateDiscountCodeGenerateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeGenerateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'prefix': !exists(json, 'prefix') ? undefined : json['prefix'],
    'length': !exists(json, 'length') ? undefined : json['length'],
  };
}

export function CreateDiscountCodeGenerateRequestToJSON(value?: CreateDiscountCodeGenerateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'prefix': value.prefix,
    'length': value.length,
  };
}

