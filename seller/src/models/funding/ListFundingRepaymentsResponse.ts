import { exists, mapValues } from '../../runtime.ts';
import {
  ListFundingRepaymentsItem,
  ListFundingRepaymentsItemFromJSON,
  ListFundingRepaymentsItemFromJSONTyped,
  ListFundingRepaymentsItemToJSON,
} from './ListFundingRepaymentsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListFundingRepaymentsResponse {
  /**
   * The rows.
   */
  data: Array<ListFundingRepaymentsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListFundingRepaymentsResponseFromJSON(json: any): ListFundingRepaymentsResponse {
  return ListFundingRepaymentsResponseFromJSONTyped(json, false);
}

export function ListFundingRepaymentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingRepaymentsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListFundingRepaymentsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListFundingRepaymentsResponseToJSON(value?: ListFundingRepaymentsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListFundingRepaymentsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

