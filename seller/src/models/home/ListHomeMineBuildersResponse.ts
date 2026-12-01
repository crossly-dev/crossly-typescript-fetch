import { exists, mapValues } from '../../runtime.ts';
import {
  ListHomeMineBuildersItem,
  ListHomeMineBuildersItemFromJSON,
  ListHomeMineBuildersItemFromJSONTyped,
  ListHomeMineBuildersItemToJSON,
} from './ListHomeMineBuildersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListHomeMineBuildersResponse {
  /**
   * The rows.
   */
  data: Array<ListHomeMineBuildersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListHomeMineBuildersResponseFromJSON(json: any): ListHomeMineBuildersResponse {
  return ListHomeMineBuildersResponseFromJSONTyped(json, false);
}

export function ListHomeMineBuildersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListHomeMineBuildersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListHomeMineBuildersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListHomeMineBuildersResponseToJSON(value?: ListHomeMineBuildersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListHomeMineBuildersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

