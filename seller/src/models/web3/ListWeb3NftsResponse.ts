import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3NftsItem,
  ListWeb3NftsItemFromJSON,
  ListWeb3NftsItemFromJSONTyped,
  ListWeb3NftsItemToJSON,
} from './ListWeb3NftsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3NftsResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3NftsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3NftsResponseFromJSON(json: any): ListWeb3NftsResponse {
  return ListWeb3NftsResponseFromJSONTyped(json, false);
}

export function ListWeb3NftsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3NftsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3NftsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3NftsResponseToJSON(value?: ListWeb3NftsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3NftsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

