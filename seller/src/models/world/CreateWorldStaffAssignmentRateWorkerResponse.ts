import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldStaffAssignmentRateWorkerResponseData,
  CreateWorldStaffAssignmentRateWorkerResponseDataFromJSON,
  CreateWorldStaffAssignmentRateWorkerResponseDataFromJSONTyped,
  CreateWorldStaffAssignmentRateWorkerResponseDataToJSON,
} from './CreateWorldStaffAssignmentRateWorkerResponseData.ts';

export interface CreateWorldStaffAssignmentRateWorkerResponse {
  data: CreateWorldStaffAssignmentRateWorkerResponseData;
}

export function CreateWorldStaffAssignmentRateWorkerResponseFromJSON(json: any): CreateWorldStaffAssignmentRateWorkerResponse {
  return CreateWorldStaffAssignmentRateWorkerResponseFromJSONTyped(json, false);
}

export function CreateWorldStaffAssignmentRateWorkerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffAssignmentRateWorkerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldStaffAssignmentRateWorkerResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldStaffAssignmentRateWorkerResponseToJSON(value?: CreateWorldStaffAssignmentRateWorkerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldStaffAssignmentRateWorkerResponseDataToJSON(value.data),
  };
}

