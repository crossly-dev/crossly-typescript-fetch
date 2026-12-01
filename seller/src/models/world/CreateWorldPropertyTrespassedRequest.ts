import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPropertyTrespassedRequest {
  scope: CreateWorldPropertyTrespassedRequestScopeEnum;
  userId?: string | null;
  handle?: string | null;
  showroomId?: string | null;
  reason?: string | null;
}

export enum CreateWorldPropertyTrespassedRequestScopeEnum {
  Owner = 'owner',
  Place = 'place'
}

export function CreateWorldPropertyTrespassedRequestFromJSON(json: any): CreateWorldPropertyTrespassedRequest {
  return CreateWorldPropertyTrespassedRequestFromJSONTyped(json, false);
}

export function CreateWorldPropertyTrespassedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPropertyTrespassedRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'scope': json['scope'],
    'userId': !exists(json, 'userId') ? undefined : json['userId'],
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
    'showroomId': !exists(json, 'showroomId') ? undefined : json['showroomId'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateWorldPropertyTrespassedRequestToJSON(value?: CreateWorldPropertyTrespassedRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'scope': value.scope,
    'userId': value.userId,
    'handle': value.handle,
    'showroomId': value.showroomId,
    'reason': value.reason,
  };
}

