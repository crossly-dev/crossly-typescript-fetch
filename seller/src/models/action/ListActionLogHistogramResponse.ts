import { exists, mapValues } from '../../runtime.ts';
import {
  ListActionLogHistogramItem,
  ListActionLogHistogramItemFromJSON,
  ListActionLogHistogramItemFromJSONTyped,
  ListActionLogHistogramItemToJSON,
} from './ListActionLogHistogramItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListActionLogHistogramResponse {
  /**
   * The rows.
   */
  data: Array<ListActionLogHistogramItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListActionLogHistogramResponseFromJSON(json: any): ListActionLogHistogramResponse {
  return ListActionLogHistogramResponseFromJSONTyped(json, false);
}

export function ListActionLogHistogramResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogHistogramResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListActionLogHistogramItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListActionLogHistogramResponseToJSON(value?: ListActionLogHistogramResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListActionLogHistogramItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

