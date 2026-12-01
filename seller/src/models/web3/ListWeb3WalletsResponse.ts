import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3WalletsItem,
  ListWeb3WalletsItemFromJSON,
  ListWeb3WalletsItemFromJSONTyped,
  ListWeb3WalletsItemToJSON,
} from './ListWeb3WalletsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3WalletsResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3WalletsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3WalletsResponseFromJSON(json: any): ListWeb3WalletsResponse {
  return ListWeb3WalletsResponseFromJSONTyped(json, false);
}

export function ListWeb3WalletsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3WalletsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3WalletsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3WalletsResponseToJSON(value?: ListWeb3WalletsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3WalletsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

