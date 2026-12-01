import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDiscountCodePauseAllRequest,
  CreateDiscountCodePauseAllRequestFromJSON,
  CreateDiscountCodePauseAllRequestFromJSONTyped,
  CreateDiscountCodePauseAllRequestToJSON,
} from '../discount/CreateDiscountCodePauseAllRequest.ts';

export interface CreateCbxBoostPauseResponse {
  data: CreateDiscountCodePauseAllRequest;
}

export function CreateCbxBoostPauseResponseFromJSON(json: any): CreateCbxBoostPauseResponse {
  return CreateCbxBoostPauseResponseFromJSONTyped(json, false);
}

export function CreateCbxBoostPauseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxBoostPauseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDiscountCodePauseAllRequestFromJSON(json['data']),
  };
}

export function CreateCbxBoostPauseResponseToJSON(value?: CreateCbxBoostPauseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDiscountCodePauseAllRequestToJSON(value.data),
  };
}

