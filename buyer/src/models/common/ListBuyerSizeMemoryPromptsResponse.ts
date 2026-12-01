import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerSizeMemoryPromptsItem,
  ListBuyerSizeMemoryPromptsItemFromJSON,
  ListBuyerSizeMemoryPromptsItemFromJSONTyped,
  ListBuyerSizeMemoryPromptsItemToJSON,
} from './ListBuyerSizeMemoryPromptsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerSizeMemoryPromptsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerSizeMemoryPromptsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerSizeMemoryPromptsResponseFromJSON(json: any): ListBuyerSizeMemoryPromptsResponse {
  return ListBuyerSizeMemoryPromptsResponseFromJSONTyped(json, false);
}

export function ListBuyerSizeMemoryPromptsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerSizeMemoryPromptsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerSizeMemoryPromptsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerSizeMemoryPromptsResponseToJSON(value?: ListBuyerSizeMemoryPromptsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerSizeMemoryPromptsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

