import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3AlertsItem,
  ListWeb3AlertsItemFromJSON,
  ListWeb3AlertsItemFromJSONTyped,
  ListWeb3AlertsItemToJSON,
} from './ListWeb3AlertsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3AlertsResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3AlertsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3AlertsResponseFromJSON(json: any): ListWeb3AlertsResponse {
  return ListWeb3AlertsResponseFromJSONTyped(json, false);
}

export function ListWeb3AlertsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3AlertsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3AlertsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3AlertsResponseToJSON(value?: ListWeb3AlertsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3AlertsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

