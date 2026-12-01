import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontHighlightItemRequest {
  storyIds: Array<string>;
}

export function CreateStorefrontHighlightItemRequestFromJSON(json: any): CreateStorefrontHighlightItemRequest {
  return CreateStorefrontHighlightItemRequestFromJSONTyped(json, false);
}

export function CreateStorefrontHighlightItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontHighlightItemRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storyIds': json['storyIds'],
  };
}

export function CreateStorefrontHighlightItemRequestToJSON(value?: CreateStorefrontHighlightItemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storyIds': value.storyIds,
  };
}

