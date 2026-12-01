import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingDelistOutcomesItem,
  ListListingDelistOutcomesItemFromJSON,
  ListListingDelistOutcomesItemFromJSONTyped,
  ListListingDelistOutcomesItemToJSON,
} from './ListListingDelistOutcomesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListListingDelistOutcomesResponse {
  /**
   * The rows.
   */
  data: Array<ListListingDelistOutcomesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListListingDelistOutcomesResponseFromJSON(json: any): ListListingDelistOutcomesResponse {
  return ListListingDelistOutcomesResponseFromJSONTyped(json, false);
}

export function ListListingDelistOutcomesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingDelistOutcomesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListListingDelistOutcomesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListListingDelistOutcomesResponseToJSON(value?: ListListingDelistOutcomesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListListingDelistOutcomesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

