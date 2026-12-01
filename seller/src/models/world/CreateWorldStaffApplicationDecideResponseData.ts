import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldStaffApplicationDecideResponseData {
  status: string;
  shifts: number;
}

export function CreateWorldStaffApplicationDecideResponseDataFromJSON(json: any): CreateWorldStaffApplicationDecideResponseData {
  return CreateWorldStaffApplicationDecideResponseDataFromJSONTyped(json, false);
}

export function CreateWorldStaffApplicationDecideResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffApplicationDecideResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'shifts': json['shifts'],
  };
}

export function CreateWorldStaffApplicationDecideResponseDataToJSON(value?: CreateWorldStaffApplicationDecideResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'shifts': value.shifts,
  };
}

