import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketIndexConsultationsItem,
  ListVaultMarketIndexConsultationsItemFromJSON,
  ListVaultMarketIndexConsultationsItemFromJSONTyped,
  ListVaultMarketIndexConsultationsItemToJSON,
} from './ListVaultMarketIndexConsultationsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketIndexConsultationsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketIndexConsultationsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketIndexConsultationsResponseFromJSON(json: any): ListVaultMarketIndexConsultationsResponse {
  return ListVaultMarketIndexConsultationsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketIndexConsultationsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexConsultationsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketIndexConsultationsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketIndexConsultationsResponseToJSON(value?: ListVaultMarketIndexConsultationsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketIndexConsultationsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

