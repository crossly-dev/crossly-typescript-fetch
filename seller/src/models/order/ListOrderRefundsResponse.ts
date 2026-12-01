import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderRefundsItem,
  ListOrderRefundsItemFromJSON,
  ListOrderRefundsItemFromJSONTyped,
  ListOrderRefundsItemToJSON,
} from './ListOrderRefundsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListOrderRefundsResponse {
  /**
   * The rows.
   */
  data: Array<ListOrderRefundsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListOrderRefundsResponseFromJSON(json: any): ListOrderRefundsResponse {
  return ListOrderRefundsResponseFromJSONTyped(json, false);
}

export function ListOrderRefundsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderRefundsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListOrderRefundsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListOrderRefundsResponseToJSON(value?: ListOrderRefundsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListOrderRefundsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

