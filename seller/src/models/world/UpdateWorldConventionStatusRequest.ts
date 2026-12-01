import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldConventionStatusRequest {
  status: UpdateWorldConventionStatusRequestStatusEnum;
}

export enum UpdateWorldConventionStatusRequestStatusEnum {
  Live = 'live',
  Cancelled = 'cancelled',
  Open = 'open',
  Ended = 'ended'
}

export function UpdateWorldConventionStatusRequestFromJSON(json: any): UpdateWorldConventionStatusRequest {
  return UpdateWorldConventionStatusRequestFromJSONTyped(json, false);
}

export function UpdateWorldConventionStatusRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldConventionStatusRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
  };
}

export function UpdateWorldConventionStatusRequestToJSON(value?: UpdateWorldConventionStatusRequest | null): any {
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

