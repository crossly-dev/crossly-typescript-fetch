import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPositionUnitsItem,
  ListVaultMarketPositionUnitsItemFromJSON,
  ListVaultMarketPositionUnitsItemFromJSONTyped,
  ListVaultMarketPositionUnitsItemToJSON,
} from './ListVaultMarketPositionUnitsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPositionUnitsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPositionUnitsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPositionUnitsResponseFromJSON(json: any): ListVaultMarketPositionUnitsResponse {
  return ListVaultMarketPositionUnitsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPositionUnitsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPositionUnitsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPositionUnitsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPositionUnitsResponseToJSON(value?: ListVaultMarketPositionUnitsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPositionUnitsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

