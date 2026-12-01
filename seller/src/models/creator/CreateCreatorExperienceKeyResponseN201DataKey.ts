import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorExperienceKeyResponseN201DataKey {
  id?: string;
  name?: string;
  prefix?: string;
  environment?: string;
  scopes?: Array<string>;
  experienceIds?: Array<string>;
  ipAllowlist?: Array<string>;
  expiresAt?: string | null;
  lastUsedAt?: string | null;
  lastUsedIp?: string | null;
  rotatedFromId?: string | null;
  createdAt?: string;
}

export function CreateCreatorExperienceKeyResponseN201DataKeyFromJSON(json: any): CreateCreatorExperienceKeyResponseN201DataKey {
  return CreateCreatorExperienceKeyResponseN201DataKeyFromJSONTyped(json, false);
}

export function CreateCreatorExperienceKeyResponseN201DataKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyResponseN201DataKey {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': !exists(json, 'id') ? undefined : json['id'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'prefix': !exists(json, 'prefix') ? undefined : json['prefix'],
    'environment': !exists(json, 'environment') ? undefined : json['environment'],
    'scopes': !exists(json, 'scopes') ? undefined : json['scopes'],
    'experienceIds': !exists(json, 'experienceIds') ? undefined : json['experienceIds'],
    'ipAllowlist': !exists(json, 'ipAllowlist') ? undefined : json['ipAllowlist'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : json['lastUsedAt'],
    'lastUsedIp': !exists(json, 'lastUsedIp') ? undefined : json['lastUsedIp'],
    'rotatedFromId': !exists(json, 'rotatedFromId') ? undefined : json['rotatedFromId'],
    'createdAt': !exists(json, 'createdAt') ? undefined : json['createdAt'],
  };
}

export function CreateCreatorExperienceKeyResponseN201DataKeyToJSON(value?: CreateCreatorExperienceKeyResponseN201DataKey | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'prefix': value.prefix,
    'environment': value.environment,
    'scopes': value.scopes,
    'experienceIds': value.experienceIds,
    'ipAllowlist': value.ipAllowlist,
    'expiresAt': value.expiresAt,
    'lastUsedAt': value.lastUsedAt,
    'lastUsedIp': value.lastUsedIp,
    'rotatedFromId': value.rotatedFromId,
    'createdAt': value.createdAt,
  };
}

