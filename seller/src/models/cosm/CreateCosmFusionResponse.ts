import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmFusionResponseData,
  CreateCosmFusionResponseDataFromJSON,
  CreateCosmFusionResponseDataFromJSONTyped,
  CreateCosmFusionResponseDataToJSON,
} from './CreateCosmFusionResponseData.ts';

export interface CreateCosmFusionResponse {
  data: CreateCosmFusionResponseData;
}

export function CreateCosmFusionResponseFromJSON(json: any): CreateCosmFusionResponse {
  return CreateCosmFusionResponseFromJSONTyped(json, false);
}

export function CreateCosmFusionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmFusionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmFusionResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmFusionResponseToJSON(value?: CreateCosmFusionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmFusionResponseDataToJSON(value.data),
  };
}

