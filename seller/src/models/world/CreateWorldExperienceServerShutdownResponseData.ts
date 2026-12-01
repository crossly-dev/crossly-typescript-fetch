import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceServerShutdownResponseData {
  mode: CreateWorldExperienceServerShutdownResponseDataModeEnum;
  scope: CreateWorldExperienceServerShutdownResponseDataScopeEnum;
  /**
   * Servers asked to move their players on.
   */
  moving: number;
  /**
   * Servers draining as they empty (reserved / test servers under a soft shutdown).
   */
  draining: number;
  /**
   * Servers stopped outright (hard, or never came up).
   */
  stopped: number;
  deadlineAt?: string | null;
}

export enum CreateWorldExperienceServerShutdownResponseDataModeEnum {
  Soft = 'soft',
  Hard = 'hard'
}/**
*/
export enum CreateWorldExperienceServerShutdownResponseDataScopeEnum {
  All = 'all',
  Outdated = 'outdated'
}

export function CreateWorldExperienceServerShutdownResponseDataFromJSON(json: any): CreateWorldExperienceServerShutdownResponseData {
  return CreateWorldExperienceServerShutdownResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceServerShutdownResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceServerShutdownResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'scope': json['scope'],
    'moving': json['moving'],
    'draining': json['draining'],
    'stopped': json['stopped'],
    'deadlineAt': !exists(json, 'deadlineAt') ? undefined : json['deadlineAt'],
  };
}

export function CreateWorldExperienceServerShutdownResponseDataToJSON(value?: CreateWorldExperienceServerShutdownResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'scope': value.scope,
    'moving': value.moving,
    'draining': value.draining,
    'stopped': value.stopped,
    'deadlineAt': value.deadlineAt,
  };
}

