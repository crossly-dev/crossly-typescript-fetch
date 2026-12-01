import { exists, mapValues } from '../../runtime.ts';
import {
  ListCosmUnlocksItem,
  ListCosmUnlocksItemFromJSON,
  ListCosmUnlocksItemFromJSONTyped,
  ListCosmUnlocksItemToJSON,
} from './ListCosmUnlocksItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCosmUnlocksResponse {
  /**
   * The rows.
   */
  data: Array<ListCosmUnlocksItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCosmUnlocksResponseFromJSON(json: any): ListCosmUnlocksResponse {
  return ListCosmUnlocksResponseFromJSONTyped(json, false);
}

export function ListCosmUnlocksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmUnlocksResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCosmUnlocksItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCosmUnlocksResponseToJSON(value?: ListCosmUnlocksResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCosmUnlocksItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

