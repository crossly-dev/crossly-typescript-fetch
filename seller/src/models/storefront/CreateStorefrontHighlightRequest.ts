import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontHighlightRequest {
  title: string;
  coverUrl?: string | null;
  storyIds?: Array<string>;
}

export function CreateStorefrontHighlightRequestFromJSON(json: any): CreateStorefrontHighlightRequest {
  return CreateStorefrontHighlightRequestFromJSONTyped(json, false);
}

export function CreateStorefrontHighlightRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontHighlightRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'coverUrl': !exists(json, 'coverUrl') ? undefined : json['coverUrl'],
    'storyIds': !exists(json, 'storyIds') ? undefined : json['storyIds'],
  };
}

export function CreateStorefrontHighlightRequestToJSON(value?: CreateStorefrontHighlightRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'coverUrl': value.coverUrl,
    'storyIds': value.storyIds,
  };
}

