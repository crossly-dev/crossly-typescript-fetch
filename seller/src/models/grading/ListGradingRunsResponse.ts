import { exists, mapValues } from '../../runtime.ts';
import {
  ListGradingRunsItem,
  ListGradingRunsItemFromJSON,
  ListGradingRunsItemFromJSONTyped,
  ListGradingRunsItemToJSON,
} from './ListGradingRunsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListGradingRunsResponse {
  /**
   * The rows.
   */
  data: Array<ListGradingRunsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListGradingRunsResponseFromJSON(json: any): ListGradingRunsResponse {
  return ListGradingRunsResponseFromJSONTyped(json, false);
}

export function ListGradingRunsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGradingRunsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListGradingRunsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListGradingRunsResponseToJSON(value?: ListGradingRunsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListGradingRunsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

