import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3SearchItem,
  ListWeb3SearchItemFromJSON,
  ListWeb3SearchItemFromJSONTyped,
  ListWeb3SearchItemToJSON,
} from './ListWeb3SearchItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3SearchResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3SearchItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3SearchResponseFromJSON(json: any): ListWeb3SearchResponse {
  return ListWeb3SearchResponseFromJSONTyped(json, false);
}

export function ListWeb3SearchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3SearchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3SearchItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3SearchResponseToJSON(value?: ListWeb3SearchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3SearchItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

