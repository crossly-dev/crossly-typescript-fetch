import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionWithdrawRequest {
  username?: string;
  status?: CreateWorldConventionWithdrawRequestStatusEnum;
}

export enum CreateWorldConventionWithdrawRequestStatusEnum {
  Declined = 'declined',
  Withdrawn = 'withdrawn'
}

export function CreateWorldConventionWithdrawRequestFromJSON(json: any): CreateWorldConventionWithdrawRequest {
  return CreateWorldConventionWithdrawRequestFromJSONTyped(json, false);
}

export function CreateWorldConventionWithdrawRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionWithdrawRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'username': !exists(json, 'username') ? undefined : json['username'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function CreateWorldConventionWithdrawRequestToJSON(value?: CreateWorldConventionWithdrawRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'username': value.username,
    'status': value.status,
  };
}

