import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontConsignmentItemResolveResponseData,
  CreateStorefrontConsignmentItemResolveResponseDataFromJSON,
  CreateStorefrontConsignmentItemResolveResponseDataFromJSONTyped,
  CreateStorefrontConsignmentItemResolveResponseDataToJSON,
} from './CreateStorefrontConsignmentItemResolveResponseData.ts';

export interface CreateStorefrontConsignmentItemResolveResponse {
  data: CreateStorefrontConsignmentItemResolveResponseData;
}

export function CreateStorefrontConsignmentItemResolveResponseFromJSON(json: any): CreateStorefrontConsignmentItemResolveResponse {
  return CreateStorefrontConsignmentItemResolveResponseFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentItemResolveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentItemResolveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateStorefrontConsignmentItemResolveResponseDataFromJSON(json['data']),
  };
}

export function CreateStorefrontConsignmentItemResolveResponseToJSON(value?: CreateStorefrontConsignmentItemResolveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateStorefrontConsignmentItemResolveResponseDataToJSON(value.data),
  };
}

