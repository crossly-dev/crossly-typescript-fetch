import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorExperienceKeyRequest {
  name: string;
  scopes: Array<string>;
  ipAllowlist: Array<string>;
  experienceIds?: Array<string>;
  environment?: CreateCreatorExperienceKeyRequestEnvironmentEnum;
  expiresInDays?: number | null;
}

export enum CreateCreatorExperienceKeyRequestEnvironmentEnum {
  Live = 'live',
  Test = 'test'
}

export function CreateCreatorExperienceKeyRequestFromJSON(json: any): CreateCreatorExperienceKeyRequest {
  return CreateCreatorExperienceKeyRequestFromJSONTyped(json, false);
}

export function CreateCreatorExperienceKeyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'scopes': json['scopes'],
    'ipAllowlist': json['ipAllowlist'],
    'experienceIds': !exists(json, 'experienceIds') ? undefined : json['experienceIds'],
    'environment': !exists(json, 'environment') ? undefined : json['environment'],
    'expiresInDays': !exists(json, 'expiresInDays') ? undefined : json['expiresInDays'],
  };
}

export function CreateCreatorExperienceKeyRequestToJSON(value?: CreateCreatorExperienceKeyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'scopes': value.scopes,
    'ipAllowlist': value.ipAllowlist,
    'experienceIds': value.experienceIds,
    'environment': value.environment,
    'expiresInDays': value.expiresInDays,
  };
}

