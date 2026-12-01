import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldWorkPostingApplyResponseData {
  id: string;
  status: string;
  autoAccepted: boolean;
  shifts: number;
}

export function CreateWorldWorkPostingApplyResponseDataFromJSON(json: any): CreateWorldWorkPostingApplyResponseData {
  return CreateWorldWorkPostingApplyResponseDataFromJSONTyped(json, false);
}

export function CreateWorldWorkPostingApplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldWorkPostingApplyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'autoAccepted': json['autoAccepted'],
    'shifts': json['shifts'],
  };
}

export function CreateWorldWorkPostingApplyResponseDataToJSON(value?: CreateWorldWorkPostingApplyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'autoAccepted': value.autoAccepted,
    'shifts': value.shifts,
  };
}

