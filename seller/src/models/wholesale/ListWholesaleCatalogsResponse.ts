import { exists, mapValues } from '../../runtime.ts';
import {
  ListWholesaleCatalogsItem,
  ListWholesaleCatalogsItemFromJSON,
  ListWholesaleCatalogsItemFromJSONTyped,
  ListWholesaleCatalogsItemToJSON,
} from './ListWholesaleCatalogsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWholesaleCatalogsResponse {
  /**
   * The rows.
   */
  data: Array<ListWholesaleCatalogsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWholesaleCatalogsResponseFromJSON(json: any): ListWholesaleCatalogsResponse {
  return ListWholesaleCatalogsResponseFromJSONTyped(json, false);
}

export function ListWholesaleCatalogsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleCatalogsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWholesaleCatalogsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWholesaleCatalogsResponseToJSON(value?: ListWholesaleCatalogsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWholesaleCatalogsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

