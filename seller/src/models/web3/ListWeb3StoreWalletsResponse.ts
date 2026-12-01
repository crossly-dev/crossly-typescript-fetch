import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3StoreWalletsItem,
  ListWeb3StoreWalletsItemFromJSON,
  ListWeb3StoreWalletsItemFromJSONTyped,
  ListWeb3StoreWalletsItemToJSON,
} from './ListWeb3StoreWalletsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3StoreWalletsResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3StoreWalletsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3StoreWalletsResponseFromJSON(json: any): ListWeb3StoreWalletsResponse {
  return ListWeb3StoreWalletsResponseFromJSONTyped(json, false);
}

export function ListWeb3StoreWalletsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3StoreWalletsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3StoreWalletsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3StoreWalletsResponseToJSON(value?: ListWeb3StoreWalletsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3StoreWalletsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

