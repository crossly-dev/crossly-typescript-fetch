import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketIndexCommitteeMinutesItem,
  ListVaultMarketIndexCommitteeMinutesItemFromJSON,
  ListVaultMarketIndexCommitteeMinutesItemFromJSONTyped,
  ListVaultMarketIndexCommitteeMinutesItemToJSON,
} from './ListVaultMarketIndexCommitteeMinutesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketIndexCommitteeMinutesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketIndexCommitteeMinutesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketIndexCommitteeMinutesResponseFromJSON(json: any): ListVaultMarketIndexCommitteeMinutesResponse {
  return ListVaultMarketIndexCommitteeMinutesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketIndexCommitteeMinutesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexCommitteeMinutesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketIndexCommitteeMinutesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketIndexCommitteeMinutesResponseToJSON(value?: ListVaultMarketIndexCommitteeMinutesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketIndexCommitteeMinutesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

