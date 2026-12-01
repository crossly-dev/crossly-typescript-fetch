import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontPolicyFromTermResponseData,
  CreateStorefrontPolicyFromTermResponseDataFromJSON,
  CreateStorefrontPolicyFromTermResponseDataFromJSONTyped,
  CreateStorefrontPolicyFromTermResponseDataToJSON,
} from './CreateStorefrontPolicyFromTermResponseData.ts';

export interface CreateStorefrontPolicyFromTermResponse {
  data: CreateStorefrontPolicyFromTermResponseData;
}

export function CreateStorefrontPolicyFromTermResponseFromJSON(json: any): CreateStorefrontPolicyFromTermResponse {
  return CreateStorefrontPolicyFromTermResponseFromJSONTyped(json, false);
}

export function CreateStorefrontPolicyFromTermResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontPolicyFromTermResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateStorefrontPolicyFromTermResponseDataFromJSON(json['data']),
  };
}

export function CreateStorefrontPolicyFromTermResponseToJSON(value?: CreateStorefrontPolicyFromTermResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateStorefrontPolicyFromTermResponseDataToJSON(value.data),
  };
}

