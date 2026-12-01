import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateProductFeedItemRequest,
  UpdateProductFeedItemRequestFromJSON,
  UpdateProductFeedItemRequestFromJSONTyped,
  UpdateProductFeedItemRequestToJSON,
} from './UpdateProductFeedItemRequest.ts';

export interface UpdateProductFeedItemResponseOverride {
  listingId: string;
  title?: string | null;
  fields: UpdateProductFeedItemRequest;
  updatedAt: string;
}

export function UpdateProductFeedItemResponseOverrideFromJSON(json: any): UpdateProductFeedItemResponseOverride {
  return UpdateProductFeedItemResponseOverrideFromJSONTyped(json, false);
}

export function UpdateProductFeedItemResponseOverrideFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductFeedItemResponseOverride {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'fields': UpdateProductFeedItemRequestFromJSON(json['fields']),
    'updatedAt': json['updatedAt'],
  };
}

export function UpdateProductFeedItemResponseOverrideToJSON(value?: UpdateProductFeedItemResponseOverride | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'title': value.title,
    'fields': UpdateProductFeedItemRequestToJSON(value.fields),
    'updatedAt': value.updatedAt,
  };
}

