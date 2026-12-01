import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingCheckDuplicateRequest {
  title?: string | null;
  images?: Array<string>;
  size?: string | null;
}

export function CreateListingCheckDuplicateRequestFromJSON(json: any): CreateListingCheckDuplicateRequest {
  return CreateListingCheckDuplicateRequestFromJSONTyped(json, false);
}

export function CreateListingCheckDuplicateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCheckDuplicateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'images': !exists(json, 'images') ? undefined : json['images'],
    'size': !exists(json, 'size') ? undefined : json['size'],
  };
}

export function CreateListingCheckDuplicateRequestToJSON(value?: CreateListingCheckDuplicateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'images': value.images,
    'size': value.size,
  };
}

