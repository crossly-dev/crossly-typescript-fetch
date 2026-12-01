import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketOptionNoticesItem,
  ListVaultMarketOptionNoticesItemFromJSON,
  ListVaultMarketOptionNoticesItemFromJSONTyped,
  ListVaultMarketOptionNoticesItemToJSON,
} from './ListVaultMarketOptionNoticesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketOptionNoticesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketOptionNoticesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketOptionNoticesResponseFromJSON(json: any): ListVaultMarketOptionNoticesResponse {
  return ListVaultMarketOptionNoticesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketOptionNoticesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionNoticesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketOptionNoticesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketOptionNoticesResponseToJSON(value?: ListVaultMarketOptionNoticesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketOptionNoticesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

