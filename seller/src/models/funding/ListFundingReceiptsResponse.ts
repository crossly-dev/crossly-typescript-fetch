import { exists, mapValues } from '../../runtime.ts';
import {
  ListFundingReceiptsItem,
  ListFundingReceiptsItemFromJSON,
  ListFundingReceiptsItemFromJSONTyped,
  ListFundingReceiptsItemToJSON,
} from './ListFundingReceiptsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListFundingReceiptsResponse {
  /**
   * The rows.
   */
  data: Array<ListFundingReceiptsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListFundingReceiptsResponseFromJSON(json: any): ListFundingReceiptsResponse {
  return ListFundingReceiptsResponseFromJSONTyped(json, false);
}

export function ListFundingReceiptsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingReceiptsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListFundingReceiptsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListFundingReceiptsResponseToJSON(value?: ListFundingReceiptsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListFundingReceiptsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

