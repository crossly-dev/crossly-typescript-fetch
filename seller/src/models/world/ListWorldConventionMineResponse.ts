import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldConventionMineItem,
  ListWorldConventionMineItemFromJSON,
  ListWorldConventionMineItemFromJSONTyped,
  ListWorldConventionMineItemToJSON,
} from './ListWorldConventionMineItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldConventionMineResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldConventionMineItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldConventionMineResponseFromJSON(json: any): ListWorldConventionMineResponse {
  return ListWorldConventionMineResponseFromJSONTyped(json, false);
}

export function ListWorldConventionMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldConventionMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldConventionMineItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldConventionMineResponseToJSON(value?: ListWorldConventionMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldConventionMineItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

