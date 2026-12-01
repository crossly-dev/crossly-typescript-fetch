import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialPropertyDeedListResponseData,
  CreateSpatialPropertyDeedListResponseDataFromJSON,
  CreateSpatialPropertyDeedListResponseDataFromJSONTyped,
  CreateSpatialPropertyDeedListResponseDataToJSON,
} from './CreateSpatialPropertyDeedListResponseData.ts';

export interface CreateSpatialPropertyDeedListResponse {
  data: CreateSpatialPropertyDeedListResponseData;
}

export function CreateSpatialPropertyDeedListResponseFromJSON(json: any): CreateSpatialPropertyDeedListResponse {
  return CreateSpatialPropertyDeedListResponseFromJSONTyped(json, false);
}

export function CreateSpatialPropertyDeedListResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyDeedListResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialPropertyDeedListResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialPropertyDeedListResponseToJSON(value?: CreateSpatialPropertyDeedListResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialPropertyDeedListResponseDataToJSON(value.data),
  };
}

