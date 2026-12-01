import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceServerShutdownRequest {
  mode?: CreateWorldExperienceServerShutdownRequestModeEnum;
  scope?: CreateWorldExperienceServerShutdownRequestScopeEnum;
  placeId?: string;
  deadlineS?: number;
  reason?: string;
}

export enum CreateWorldExperienceServerShutdownRequestModeEnum {
  Soft = 'soft',
  Hard = 'hard'
}/**
*/
export enum CreateWorldExperienceServerShutdownRequestScopeEnum {
  All = 'all',
  Outdated = 'outdated'
}

export function CreateWorldExperienceServerShutdownRequestFromJSON(json: any): CreateWorldExperienceServerShutdownRequest {
  return CreateWorldExperienceServerShutdownRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceServerShutdownRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceServerShutdownRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'scope': !exists(json, 'scope') ? undefined : json['scope'],
    'placeId': !exists(json, 'placeId') ? undefined : json['placeId'],
    'deadlineS': !exists(json, 'deadlineS') ? undefined : json['deadlineS'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateWorldExperienceServerShutdownRequestToJSON(value?: CreateWorldExperienceServerShutdownRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'scope': value.scope,
    'placeId': value.placeId,
    'deadlineS': value.deadlineS,
    'reason': value.reason,
  };
}

