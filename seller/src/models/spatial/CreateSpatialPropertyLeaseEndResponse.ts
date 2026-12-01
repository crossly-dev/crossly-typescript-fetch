import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialPropertyLeaseEndResponseData,
  CreateSpatialPropertyLeaseEndResponseDataFromJSON,
  CreateSpatialPropertyLeaseEndResponseDataFromJSONTyped,
  CreateSpatialPropertyLeaseEndResponseDataToJSON,
} from './CreateSpatialPropertyLeaseEndResponseData.ts';

export interface CreateSpatialPropertyLeaseEndResponse {
  data: CreateSpatialPropertyLeaseEndResponseData;
}

export function CreateSpatialPropertyLeaseEndResponseFromJSON(json: any): CreateSpatialPropertyLeaseEndResponse {
  return CreateSpatialPropertyLeaseEndResponseFromJSONTyped(json, false);
}

export function CreateSpatialPropertyLeaseEndResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyLeaseEndResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialPropertyLeaseEndResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialPropertyLeaseEndResponseToJSON(value?: CreateSpatialPropertyLeaseEndResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialPropertyLeaseEndResponseDataToJSON(value.data),
  };
}

