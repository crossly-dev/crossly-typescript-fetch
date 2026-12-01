import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontSitePostRequest {
  slug?: string;
  content?: any | null;
}

export function CreateStorefrontSitePostRequestFromJSON(json: any): CreateStorefrontSitePostRequest {
  return CreateStorefrontSitePostRequestFromJSONTyped(json, false);
}

export function CreateStorefrontSitePostRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePostRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'content': !exists(json, 'content') ? undefined : json['content'],
  };
}

export function CreateStorefrontSitePostRequestToJSON(value?: CreateStorefrontSitePostRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'content': value.content,
  };
}

