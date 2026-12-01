import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3LaunchesItem,
  ListWeb3LaunchesItemFromJSON,
  ListWeb3LaunchesItemFromJSONTyped,
  ListWeb3LaunchesItemToJSON,
} from './ListWeb3LaunchesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3LaunchesResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3LaunchesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3LaunchesResponseFromJSON(json: any): ListWeb3LaunchesResponse {
  return ListWeb3LaunchesResponseFromJSONTyped(json, false);
}

export function ListWeb3LaunchesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3LaunchesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3LaunchesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3LaunchesResponseToJSON(value?: ListWeb3LaunchesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3LaunchesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

