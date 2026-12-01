import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketP2pUnitsItem,
  ListVaultMarketP2pUnitsItemFromJSON,
  ListVaultMarketP2pUnitsItemFromJSONTyped,
  ListVaultMarketP2pUnitsItemToJSON,
} from './ListVaultMarketP2pUnitsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketP2pUnitsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketP2pUnitsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketP2pUnitsResponseFromJSON(json: any): ListVaultMarketP2pUnitsResponse {
  return ListVaultMarketP2pUnitsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketP2pUnitsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketP2pUnitsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketP2pUnitsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketP2pUnitsResponseToJSON(value?: ListVaultMarketP2pUnitsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketP2pUnitsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

