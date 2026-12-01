import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPartnerFinderItem,
  ListVaultMarketPartnerFinderItemFromJSON,
  ListVaultMarketPartnerFinderItemFromJSONTyped,
  ListVaultMarketPartnerFinderItemToJSON,
} from './ListVaultMarketPartnerFinderItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPartnerFinderResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPartnerFinderItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPartnerFinderResponseFromJSON(json: any): ListVaultMarketPartnerFinderResponse {
  return ListVaultMarketPartnerFinderResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPartnerFinderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPartnerFinderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPartnerFinderItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPartnerFinderResponseToJSON(value?: ListVaultMarketPartnerFinderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPartnerFinderItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

