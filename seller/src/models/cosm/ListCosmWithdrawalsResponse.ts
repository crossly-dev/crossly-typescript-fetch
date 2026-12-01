import { exists, mapValues } from '../../runtime.ts';
import {
  ListCosmWithdrawalsItem,
  ListCosmWithdrawalsItemFromJSON,
  ListCosmWithdrawalsItemFromJSONTyped,
  ListCosmWithdrawalsItemToJSON,
} from './ListCosmWithdrawalsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCosmWithdrawalsResponse {
  /**
   * The rows.
   */
  data: Array<ListCosmWithdrawalsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCosmWithdrawalsResponseFromJSON(json: any): ListCosmWithdrawalsResponse {
  return ListCosmWithdrawalsResponseFromJSONTyped(json, false);
}

export function ListCosmWithdrawalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmWithdrawalsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCosmWithdrawalsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCosmWithdrawalsResponseToJSON(value?: ListCosmWithdrawalsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCosmWithdrawalsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

