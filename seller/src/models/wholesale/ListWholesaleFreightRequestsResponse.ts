import { exists, mapValues } from '../../runtime.ts';
import {
  ListWholesaleFreightRequestsItem,
  ListWholesaleFreightRequestsItemFromJSON,
  ListWholesaleFreightRequestsItemFromJSONTyped,
  ListWholesaleFreightRequestsItemToJSON,
} from './ListWholesaleFreightRequestsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWholesaleFreightRequestsResponse {
  /**
   * The rows.
   */
  data: Array<ListWholesaleFreightRequestsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWholesaleFreightRequestsResponseFromJSON(json: any): ListWholesaleFreightRequestsResponse {
  return ListWholesaleFreightRequestsResponseFromJSONTyped(json, false);
}

export function ListWholesaleFreightRequestsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleFreightRequestsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWholesaleFreightRequestsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWholesaleFreightRequestsResponseToJSON(value?: ListWholesaleFreightRequestsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWholesaleFreightRequestsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

