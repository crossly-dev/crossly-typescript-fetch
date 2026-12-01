import { exists, mapValues } from '../../runtime.ts';
import {
  ListNetworkPoolLogItem,
  ListNetworkPoolLogItemFromJSON,
  ListNetworkPoolLogItemFromJSONTyped,
  ListNetworkPoolLogItemToJSON,
} from './ListNetworkPoolLogItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListNetworkPoolLogResponse {
  /**
   * The rows.
   */
  data: Array<ListNetworkPoolLogItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListNetworkPoolLogResponseFromJSON(json: any): ListNetworkPoolLogResponse {
  return ListNetworkPoolLogResponseFromJSONTyped(json, false);
}

export function ListNetworkPoolLogResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListNetworkPoolLogResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListNetworkPoolLogItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListNetworkPoolLogResponseToJSON(value?: ListNetworkPoolLogResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListNetworkPoolLogItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

