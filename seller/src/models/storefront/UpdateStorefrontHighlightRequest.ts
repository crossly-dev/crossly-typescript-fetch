import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontHighlightRequest {
  title?: string;
  coverUrl?: string | null;
}

export function UpdateStorefrontHighlightRequestFromJSON(json: any): UpdateStorefrontHighlightRequest {
  return UpdateStorefrontHighlightRequestFromJSONTyped(json, false);
}

export function UpdateStorefrontHighlightRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontHighlightRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'coverUrl': !exists(json, 'coverUrl') ? undefined : json['coverUrl'],
  };
}

export function UpdateStorefrontHighlightRequestToJSON(value?: UpdateStorefrontHighlightRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'coverUrl': value.coverUrl,
  };
}

