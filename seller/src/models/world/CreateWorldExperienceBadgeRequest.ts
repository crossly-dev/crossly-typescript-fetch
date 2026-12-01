import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceBadgeRequest {
  name: string;
  description?: string;
  iconSha256?: string | null;
  enabled?: boolean;
}

export function CreateWorldExperienceBadgeRequestFromJSON(json: any): CreateWorldExperienceBadgeRequest {
  return CreateWorldExperienceBadgeRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceBadgeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceBadgeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'iconSha256': !exists(json, 'iconSha256') ? undefined : json['iconSha256'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
  };
}

export function CreateWorldExperienceBadgeRequestToJSON(value?: CreateWorldExperienceBadgeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'iconSha256': value.iconSha256,
    'enabled': value.enabled,
  };
}

