import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldWorkAssignmentRateEmployerRequest {
  paidOnTime: number;
  accurate: number;
  conduct: number;
  comment?: string | null;
}

export function CreateWorldWorkAssignmentRateEmployerRequestFromJSON(json: any): CreateWorldWorkAssignmentRateEmployerRequest {
  return CreateWorldWorkAssignmentRateEmployerRequestFromJSONTyped(json, false);
}

export function CreateWorldWorkAssignmentRateEmployerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldWorkAssignmentRateEmployerRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paidOnTime': json['paidOnTime'],
    'accurate': json['accurate'],
    'conduct': json['conduct'],
    'comment': !exists(json, 'comment') ? undefined : json['comment'],
  };
}

export function CreateWorldWorkAssignmentRateEmployerRequestToJSON(value?: CreateWorldWorkAssignmentRateEmployerRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paidOnTime': value.paidOnTime,
    'accurate': value.accurate,
    'conduct': value.conduct,
    'comment': value.comment,
  };
}

