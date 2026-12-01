import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPartnerAccrualsItem,
  ListVaultMarketPartnerAccrualsItemFromJSON,
  ListVaultMarketPartnerAccrualsItemFromJSONTyped,
  ListVaultMarketPartnerAccrualsItemToJSON,
} from './ListVaultMarketPartnerAccrualsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPartnerAccrualsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPartnerAccrualsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPartnerAccrualsResponseFromJSON(json: any): ListVaultMarketPartnerAccrualsResponse {
  return ListVaultMarketPartnerAccrualsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPartnerAccrualsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPartnerAccrualsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPartnerAccrualsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPartnerAccrualsResponseToJSON(value?: ListVaultMarketPartnerAccrualsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPartnerAccrualsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

