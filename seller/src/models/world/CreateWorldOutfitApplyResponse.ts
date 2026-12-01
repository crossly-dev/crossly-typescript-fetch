import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldOutfitApplyResponseData,
  CreateWorldOutfitApplyResponseDataFromJSON,
  CreateWorldOutfitApplyResponseDataFromJSONTyped,
  CreateWorldOutfitApplyResponseDataToJSON,
} from './CreateWorldOutfitApplyResponseData.ts';

export interface CreateWorldOutfitApplyResponse {
  data: CreateWorldOutfitApplyResponseData;
}

export function CreateWorldOutfitApplyResponseFromJSON(json: any): CreateWorldOutfitApplyResponse {
  return CreateWorldOutfitApplyResponseFromJSONTyped(json, false);
}

export function CreateWorldOutfitApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldOutfitApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldOutfitApplyResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldOutfitApplyResponseToJSON(value?: CreateWorldOutfitApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldOutfitApplyResponseDataToJSON(value.data),
  };
}

