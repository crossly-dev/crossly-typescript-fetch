import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPositionsItem,
  ListVaultMarketPositionsItemFromJSON,
  ListVaultMarketPositionsItemFromJSONTyped,
  ListVaultMarketPositionsItemToJSON,
} from './ListVaultMarketPositionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPositionsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPositionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPositionsResponseFromJSON(json: any): ListVaultMarketPositionsResponse {
  return ListVaultMarketPositionsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPositionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPositionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPositionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPositionsResponseToJSON(value?: ListVaultMarketPositionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPositionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

