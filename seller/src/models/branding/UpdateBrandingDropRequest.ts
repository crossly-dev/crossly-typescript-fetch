import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBrandingDropRequest {
  name?: string;
  description?: string | null;
  coverImageUrl?: string | null;
  config?: { [key: string]: any; };
}

export function UpdateBrandingDropRequestFromJSON(json: any): UpdateBrandingDropRequest {
  return UpdateBrandingDropRequestFromJSONTyped(json, false);
}

export function UpdateBrandingDropRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingDropRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'config': !exists(json, 'config') ? undefined : json['config'],
  };
}

export function UpdateBrandingDropRequestToJSON(value?: UpdateBrandingDropRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'config': value.config,
  };
}

