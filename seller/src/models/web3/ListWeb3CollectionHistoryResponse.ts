import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3CollectionHistoryItem,
  ListWeb3CollectionHistoryItemFromJSON,
  ListWeb3CollectionHistoryItemFromJSONTyped,
  ListWeb3CollectionHistoryItemToJSON,
} from './ListWeb3CollectionHistoryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3CollectionHistoryResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3CollectionHistoryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3CollectionHistoryResponseFromJSON(json: any): ListWeb3CollectionHistoryResponse {
  return ListWeb3CollectionHistoryResponseFromJSONTyped(json, false);
}

export function ListWeb3CollectionHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3CollectionHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3CollectionHistoryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3CollectionHistoryResponseToJSON(value?: ListWeb3CollectionHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3CollectionHistoryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

