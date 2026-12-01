import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVariationGroupResponseData,
  CreateVariationGroupResponseDataFromJSON,
  CreateVariationGroupResponseDataFromJSONTyped,
  CreateVariationGroupResponseDataToJSON,
} from './CreateVariationGroupResponseData.ts';

export interface CreateVariationGroupResponse {
  data: CreateVariationGroupResponseData;
}

export function CreateVariationGroupResponseFromJSON(json: any): CreateVariationGroupResponse {
  return CreateVariationGroupResponseFromJSONTyped(json, false);
}

export function CreateVariationGroupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateVariationGroupResponseDataFromJSON(json['data']),
  };
}

export function CreateVariationGroupResponseToJSON(value?: CreateVariationGroupResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateVariationGroupResponseDataToJSON(value.data),
  };
}

