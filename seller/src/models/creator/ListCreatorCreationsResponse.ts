import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorCreationsItem,
  ListCreatorCreationsItemFromJSON,
  ListCreatorCreationsItemFromJSONTyped,
  ListCreatorCreationsItemToJSON,
} from './ListCreatorCreationsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCreatorCreationsResponse {
  /**
   * The rows.
   */
  data: Array<ListCreatorCreationsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCreatorCreationsResponseFromJSON(json: any): ListCreatorCreationsResponse {
  return ListCreatorCreationsResponseFromJSONTyped(json, false);
}

export function ListCreatorCreationsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCreationsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCreatorCreationsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCreatorCreationsResponseToJSON(value?: ListCreatorCreationsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCreatorCreationsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

