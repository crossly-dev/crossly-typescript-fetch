import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldStaffAssignmentRateWorkerResponseData {
  rated: boolean;
}

export function CreateWorldStaffAssignmentRateWorkerResponseDataFromJSON(json: any): CreateWorldStaffAssignmentRateWorkerResponseData {
  return CreateWorldStaffAssignmentRateWorkerResponseDataFromJSONTyped(json, false);
}

export function CreateWorldStaffAssignmentRateWorkerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffAssignmentRateWorkerResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rated': json['rated'],
  };
}

export function CreateWorldStaffAssignmentRateWorkerResponseDataToJSON(value?: CreateWorldStaffAssignmentRateWorkerResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rated': value.rated,
  };
}

