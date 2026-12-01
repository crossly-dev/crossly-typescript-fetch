import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialStreetApplyResponseData,
  CreateSpatialStreetApplyResponseDataFromJSON,
  CreateSpatialStreetApplyResponseDataFromJSONTyped,
  CreateSpatialStreetApplyResponseDataToJSON,
} from './CreateSpatialStreetApplyResponseData.ts';

export interface CreateSpatialStreetApplyResponse {
  data: CreateSpatialStreetApplyResponseData;
}

export function CreateSpatialStreetApplyResponseFromJSON(json: any): CreateSpatialStreetApplyResponse {
  return CreateSpatialStreetApplyResponseFromJSONTyped(json, false);
}

export function CreateSpatialStreetApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialStreetApplyResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialStreetApplyResponseToJSON(value?: CreateSpatialStreetApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialStreetApplyResponseDataToJSON(value.data),
  };
}

