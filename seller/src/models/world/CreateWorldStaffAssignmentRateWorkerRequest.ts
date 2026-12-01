import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldStaffAssignmentRateWorkerRequest {
  reliability: number;
  skill: number;
  conduct: number;
  comment?: string | null;
}

export function CreateWorldStaffAssignmentRateWorkerRequestFromJSON(json: any): CreateWorldStaffAssignmentRateWorkerRequest {
  return CreateWorldStaffAssignmentRateWorkerRequestFromJSONTyped(json, false);
}

export function CreateWorldStaffAssignmentRateWorkerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffAssignmentRateWorkerRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reliability': json['reliability'],
    'skill': json['skill'],
    'conduct': json['conduct'],
    'comment': !exists(json, 'comment') ? undefined : json['comment'],
  };
}

export function CreateWorldStaffAssignmentRateWorkerRequestToJSON(value?: CreateWorldStaffAssignmentRateWorkerRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reliability': value.reliability,
    'skill': value.skill,
    'conduct': value.conduct,
    'comment': value.comment,
  };
}

