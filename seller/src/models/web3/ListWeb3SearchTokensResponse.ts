import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3SearchTokensItem,
  ListWeb3SearchTokensItemFromJSON,
  ListWeb3SearchTokensItemFromJSONTyped,
  ListWeb3SearchTokensItemToJSON,
} from './ListWeb3SearchTokensItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3SearchTokensResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3SearchTokensItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3SearchTokensResponseFromJSON(json: any): ListWeb3SearchTokensResponse {
  return ListWeb3SearchTokensResponseFromJSONTyped(json, false);
}

export function ListWeb3SearchTokensResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3SearchTokensResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3SearchTokensItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3SearchTokensResponseToJSON(value?: ListWeb3SearchTokensResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3SearchTokensItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

