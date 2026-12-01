import { exists, mapValues } from '../../runtime.ts';
import {
  ListEmbedKeysItem,
  ListEmbedKeysItemFromJSON,
  ListEmbedKeysItemFromJSONTyped,
  ListEmbedKeysItemToJSON,
} from './ListEmbedKeysItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListEmbedKeysResponse {
  /**
   * The rows.
   */
  data: Array<ListEmbedKeysItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListEmbedKeysResponseFromJSON(json: any): ListEmbedKeysResponse {
  return ListEmbedKeysResponseFromJSONTyped(json, false);
}

export function ListEmbedKeysResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListEmbedKeysResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListEmbedKeysItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListEmbedKeysResponseToJSON(value?: ListEmbedKeysResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListEmbedKeysItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

