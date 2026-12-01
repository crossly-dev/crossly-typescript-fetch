import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderShipGroupsItem,
  ListOrderShipGroupsItemFromJSON,
  ListOrderShipGroupsItemFromJSONTyped,
  ListOrderShipGroupsItemToJSON,
} from './ListOrderShipGroupsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListOrderShipGroupsResponse {
  /**
   * The rows.
   */
  data: Array<ListOrderShipGroupsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListOrderShipGroupsResponseFromJSON(json: any): ListOrderShipGroupsResponse {
  return ListOrderShipGroupsResponseFromJSONTyped(json, false);
}

export function ListOrderShipGroupsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderShipGroupsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListOrderShipGroupsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListOrderShipGroupsResponseToJSON(value?: ListOrderShipGroupsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListOrderShipGroupsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

