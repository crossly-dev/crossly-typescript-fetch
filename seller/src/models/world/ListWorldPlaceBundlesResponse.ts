import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldPlaceBundlesItem,
  ListWorldPlaceBundlesItemFromJSON,
  ListWorldPlaceBundlesItemFromJSONTyped,
  ListWorldPlaceBundlesItemToJSON,
} from './ListWorldPlaceBundlesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldPlaceBundlesResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldPlaceBundlesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldPlaceBundlesResponseFromJSON(json: any): ListWorldPlaceBundlesResponse {
  return ListWorldPlaceBundlesResponseFromJSONTyped(json, false);
}

export function ListWorldPlaceBundlesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceBundlesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldPlaceBundlesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldPlaceBundlesResponseToJSON(value?: ListWorldPlaceBundlesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldPlaceBundlesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

