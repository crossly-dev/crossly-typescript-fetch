import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateProductFeedItemRequest,
  UpdateProductFeedItemRequestFromJSON,
  UpdateProductFeedItemRequestFromJSONTyped,
  UpdateProductFeedItemRequestToJSON,
} from './UpdateProductFeedItemRequest.ts';

export interface GetProductFeedItemResponseOverrides {
  listingId: string;
  title?: string | null;
  fields: UpdateProductFeedItemRequest;
  updatedAt: string;
}

export function GetProductFeedItemResponseOverridesFromJSON(json: any): GetProductFeedItemResponseOverrides {
  return GetProductFeedItemResponseOverridesFromJSONTyped(json, false);
}

export function GetProductFeedItemResponseOverridesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedItemResponseOverrides {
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

export function GetProductFeedItemResponseOverridesToJSON(value?: GetProductFeedItemResponseOverrides | null): any {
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

