import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialPropertyDeedMaintenanceResponseData,
  CreateSpatialPropertyDeedMaintenanceResponseDataFromJSON,
  CreateSpatialPropertyDeedMaintenanceResponseDataFromJSONTyped,
  CreateSpatialPropertyDeedMaintenanceResponseDataToJSON,
} from './CreateSpatialPropertyDeedMaintenanceResponseData.ts';

export interface CreateSpatialPropertyDeedMaintenanceResponse {
  data: CreateSpatialPropertyDeedMaintenanceResponseData;
}

export function CreateSpatialPropertyDeedMaintenanceResponseFromJSON(json: any): CreateSpatialPropertyDeedMaintenanceResponse {
  return CreateSpatialPropertyDeedMaintenanceResponseFromJSONTyped(json, false);
}

export function CreateSpatialPropertyDeedMaintenanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyDeedMaintenanceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialPropertyDeedMaintenanceResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialPropertyDeedMaintenanceResponseToJSON(value?: CreateSpatialPropertyDeedMaintenanceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialPropertyDeedMaintenanceResponseDataToJSON(value.data),
  };
}

