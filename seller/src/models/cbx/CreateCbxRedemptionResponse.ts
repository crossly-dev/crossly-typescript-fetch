import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxRedemptionResponseData,
  CreateCbxRedemptionResponseDataFromJSON,
  CreateCbxRedemptionResponseDataFromJSONTyped,
  CreateCbxRedemptionResponseDataToJSON,
} from './CreateCbxRedemptionResponseData.ts';

export interface CreateCbxRedemptionResponse {
  data: CreateCbxRedemptionResponseData;
}

export function CreateCbxRedemptionResponseFromJSON(json: any): CreateCbxRedemptionResponse {
  return CreateCbxRedemptionResponseFromJSONTyped(json, false);
}

export function CreateCbxRedemptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRedemptionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxRedemptionResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxRedemptionResponseToJSON(value?: CreateCbxRedemptionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxRedemptionResponseDataToJSON(value.data),
  };
}

