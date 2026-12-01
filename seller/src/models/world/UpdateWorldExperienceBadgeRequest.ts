import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceBadgeRequest {
  name?: string;
  description?: string;
  iconSha256?: string | null;
  enabled?: boolean;
}

export function UpdateWorldExperienceBadgeRequestFromJSON(json: any): UpdateWorldExperienceBadgeRequest {
  return UpdateWorldExperienceBadgeRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceBadgeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceBadgeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'iconSha256': !exists(json, 'iconSha256') ? undefined : json['iconSha256'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
  };
}

export function UpdateWorldExperienceBadgeRequestToJSON(value?: UpdateWorldExperienceBadgeRequest | null): any {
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

