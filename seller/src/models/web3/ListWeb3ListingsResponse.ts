import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3ListingsItem,
  ListWeb3ListingsItemFromJSON,
  ListWeb3ListingsItemFromJSONTyped,
  ListWeb3ListingsItemToJSON,
} from './ListWeb3ListingsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3ListingsResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3ListingsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3ListingsResponseFromJSON(json: any): ListWeb3ListingsResponse {
  return ListWeb3ListingsResponseFromJSONTyped(json, false);
}

export function ListWeb3ListingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3ListingsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3ListingsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3ListingsResponseToJSON(value?: ListWeb3ListingsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3ListingsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

