import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontHighlightsItem,
  ListStorefrontHighlightsItemFromJSON,
  ListStorefrontHighlightsItemFromJSONTyped,
  ListStorefrontHighlightsItemToJSON,
} from './ListStorefrontHighlightsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStorefrontHighlightsResponse {
  /**
   * The rows.
   */
  data: Array<ListStorefrontHighlightsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStorefrontHighlightsResponseFromJSON(json: any): ListStorefrontHighlightsResponse {
  return ListStorefrontHighlightsResponseFromJSONTyped(json, false);
}

export function ListStorefrontHighlightsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontHighlightsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStorefrontHighlightsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStorefrontHighlightsResponseToJSON(value?: ListStorefrontHighlightsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStorefrontHighlightsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

