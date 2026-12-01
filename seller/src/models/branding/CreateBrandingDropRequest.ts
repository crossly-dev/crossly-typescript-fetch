import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandingDropRequest {
  name: string;
  config: { [key: string]: any; };
  description?: string | null;
  coverImageUrl?: string | null;
}

export function CreateBrandingDropRequestFromJSON(json: any): CreateBrandingDropRequest {
  return CreateBrandingDropRequestFromJSONTyped(json, false);
}

export function CreateBrandingDropRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'config': json['config'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
  };
}

export function CreateBrandingDropRequestToJSON(value?: CreateBrandingDropRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'config': value.config,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
  };
}

