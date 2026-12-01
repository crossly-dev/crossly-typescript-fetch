import { exists, mapValues } from '../../runtime.ts';
import {
  ListAutomaticDiscountsItem,
  ListAutomaticDiscountsItemFromJSON,
  ListAutomaticDiscountsItemFromJSONTyped,
  ListAutomaticDiscountsItemToJSON,
} from './ListAutomaticDiscountsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListAutomaticDiscountsResponse {
  /**
   * The rows.
   */
  data: Array<ListAutomaticDiscountsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListAutomaticDiscountsResponseFromJSON(json: any): ListAutomaticDiscountsResponse {
  return ListAutomaticDiscountsResponseFromJSONTyped(json, false);
}

export function ListAutomaticDiscountsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomaticDiscountsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListAutomaticDiscountsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListAutomaticDiscountsResponseToJSON(value?: ListAutomaticDiscountsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListAutomaticDiscountsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

