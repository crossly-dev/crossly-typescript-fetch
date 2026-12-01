import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3ActivityItem,
  ListWeb3ActivityItemFromJSON,
  ListWeb3ActivityItemFromJSONTyped,
  ListWeb3ActivityItemToJSON,
} from './ListWeb3ActivityItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3ActivityResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3ActivityItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3ActivityResponseFromJSON(json: any): ListWeb3ActivityResponse {
  return ListWeb3ActivityResponseFromJSONTyped(json, false);
}

export function ListWeb3ActivityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3ActivityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3ActivityItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3ActivityResponseToJSON(value?: ListWeb3ActivityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3ActivityItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

