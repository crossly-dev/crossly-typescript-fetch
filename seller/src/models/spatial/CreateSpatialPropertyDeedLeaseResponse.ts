import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialPropertyDeedLeaseResponseData,
  CreateSpatialPropertyDeedLeaseResponseDataFromJSON,
  CreateSpatialPropertyDeedLeaseResponseDataFromJSONTyped,
  CreateSpatialPropertyDeedLeaseResponseDataToJSON,
} from './CreateSpatialPropertyDeedLeaseResponseData.ts';

export interface CreateSpatialPropertyDeedLeaseResponse {
  data: CreateSpatialPropertyDeedLeaseResponseData;
}

export function CreateSpatialPropertyDeedLeaseResponseFromJSON(json: any): CreateSpatialPropertyDeedLeaseResponse {
  return CreateSpatialPropertyDeedLeaseResponseFromJSONTyped(json, false);
}

export function CreateSpatialPropertyDeedLeaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyDeedLeaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialPropertyDeedLeaseResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialPropertyDeedLeaseResponseToJSON(value?: CreateSpatialPropertyDeedLeaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialPropertyDeedLeaseResponseDataToJSON(value.data),
  };
}

