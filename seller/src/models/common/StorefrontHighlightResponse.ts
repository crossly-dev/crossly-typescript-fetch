import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontHighlightsItem,
  ListStorefrontHighlightsItemFromJSON,
  ListStorefrontHighlightsItemFromJSONTyped,
  ListStorefrontHighlightsItemToJSON,
} from '../storefront/ListStorefrontHighlightsItem.ts';

export interface StorefrontHighlightResponse {
  data: ListStorefrontHighlightsItem;
}

export function StorefrontHighlightResponseFromJSON(json: any): StorefrontHighlightResponse {
  return StorefrontHighlightResponseFromJSONTyped(json, false);
}

export function StorefrontHighlightResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontHighlightResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListStorefrontHighlightsItemFromJSON(json['data']),
  };
}

export function StorefrontHighlightResponseToJSON(value?: StorefrontHighlightResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListStorefrontHighlightsItemToJSON(value.data),
  };
}

