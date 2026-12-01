import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultReceiptsItem,
  ListVaultReceiptsItemFromJSON,
  ListVaultReceiptsItemFromJSONTyped,
  ListVaultReceiptsItemToJSON,
} from './ListVaultReceiptsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultReceiptsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultReceiptsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultReceiptsResponseFromJSON(json: any): ListVaultReceiptsResponse {
  return ListVaultReceiptsResponseFromJSONTyped(json, false);
}

export function ListVaultReceiptsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultReceiptsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultReceiptsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultReceiptsResponseToJSON(value?: ListVaultReceiptsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultReceiptsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

