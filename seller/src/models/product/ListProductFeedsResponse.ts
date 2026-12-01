import { exists, mapValues } from '../../runtime.ts';
import {
  ListProductFeedsItem,
  ListProductFeedsItemFromJSON,
  ListProductFeedsItemFromJSONTyped,
  ListProductFeedsItemToJSON,
} from './ListProductFeedsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListProductFeedsResponse {
  /**
   * The rows.
   */
  data: Array<ListProductFeedsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListProductFeedsResponseFromJSON(json: any): ListProductFeedsResponse {
  return ListProductFeedsResponseFromJSONTyped(json, false);
}

export function ListProductFeedsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListProductFeedsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListProductFeedsResponseToJSON(value?: ListProductFeedsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListProductFeedsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

