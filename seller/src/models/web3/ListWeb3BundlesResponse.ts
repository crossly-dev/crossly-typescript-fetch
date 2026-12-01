import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3BundlesItem,
  ListWeb3BundlesItemFromJSON,
  ListWeb3BundlesItemFromJSONTyped,
  ListWeb3BundlesItemToJSON,
} from './ListWeb3BundlesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3BundlesResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3BundlesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3BundlesResponseFromJSON(json: any): ListWeb3BundlesResponse {
  return ListWeb3BundlesResponseFromJSONTyped(json, false);
}

export function ListWeb3BundlesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3BundlesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3BundlesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3BundlesResponseToJSON(value?: ListWeb3BundlesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3BundlesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

