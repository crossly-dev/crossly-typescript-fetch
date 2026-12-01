import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorRewardMonthsItem,
  ListCreatorRewardMonthsItemFromJSON,
  ListCreatorRewardMonthsItemFromJSONTyped,
  ListCreatorRewardMonthsItemToJSON,
} from './ListCreatorRewardMonthsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCreatorRewardMonthsResponse {
  /**
   * The rows.
   */
  data: Array<ListCreatorRewardMonthsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCreatorRewardMonthsResponseFromJSON(json: any): ListCreatorRewardMonthsResponse {
  return ListCreatorRewardMonthsResponseFromJSONTyped(json, false);
}

export function ListCreatorRewardMonthsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorRewardMonthsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCreatorRewardMonthsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCreatorRewardMonthsResponseToJSON(value?: ListCreatorRewardMonthsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCreatorRewardMonthsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

