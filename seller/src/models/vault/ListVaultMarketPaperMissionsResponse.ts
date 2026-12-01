import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPaperMissionsItem,
  ListVaultMarketPaperMissionsItemFromJSON,
  ListVaultMarketPaperMissionsItemFromJSONTyped,
  ListVaultMarketPaperMissionsItemToJSON,
} from './ListVaultMarketPaperMissionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPaperMissionsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPaperMissionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPaperMissionsResponseFromJSON(json: any): ListVaultMarketPaperMissionsResponse {
  return ListVaultMarketPaperMissionsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPaperMissionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPaperMissionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPaperMissionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPaperMissionsResponseToJSON(value?: ListVaultMarketPaperMissionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPaperMissionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

