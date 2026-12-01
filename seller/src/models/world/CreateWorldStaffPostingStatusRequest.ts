import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldStaffPostingStatusRequest {
  status: CreateWorldStaffPostingStatusRequestStatusEnum;
}

export enum CreateWorldStaffPostingStatusRequestStatusEnum {
  Paused = 'paused',
  Open = 'open',
  Closed = 'closed'
}

export function CreateWorldStaffPostingStatusRequestFromJSON(json: any): CreateWorldStaffPostingStatusRequest {
  return CreateWorldStaffPostingStatusRequestFromJSONTyped(json, false);
}

export function CreateWorldStaffPostingStatusRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffPostingStatusRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
  };
}

export function CreateWorldStaffPostingStatusRequestToJSON(value?: CreateWorldStaffPostingStatusRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
  };
}

