import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3AuctionsItem,
  ListWeb3AuctionsItemFromJSON,
  ListWeb3AuctionsItemFromJSONTyped,
  ListWeb3AuctionsItemToJSON,
} from './ListWeb3AuctionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3AuctionsResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3AuctionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3AuctionsResponseFromJSON(json: any): ListWeb3AuctionsResponse {
  return ListWeb3AuctionsResponseFromJSONTyped(json, false);
}

export function ListWeb3AuctionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3AuctionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3AuctionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3AuctionsResponseToJSON(value?: ListWeb3AuctionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3AuctionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

