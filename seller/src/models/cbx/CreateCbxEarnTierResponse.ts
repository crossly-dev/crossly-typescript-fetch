import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxEarnTierResponseData,
  CreateCbxEarnTierResponseDataFromJSON,
  CreateCbxEarnTierResponseDataFromJSONTyped,
  CreateCbxEarnTierResponseDataToJSON,
} from './CreateCbxEarnTierResponseData.ts';

export interface CreateCbxEarnTierResponse {
  data: CreateCbxEarnTierResponseData;
}

export function CreateCbxEarnTierResponseFromJSON(json: any): CreateCbxEarnTierResponse {
  return CreateCbxEarnTierResponseFromJSONTyped(json, false);
}

export function CreateCbxEarnTierResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxEarnTierResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxEarnTierResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxEarnTierResponseToJSON(value?: CreateCbxEarnTierResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxEarnTierResponseDataToJSON(value.data),
  };
}

