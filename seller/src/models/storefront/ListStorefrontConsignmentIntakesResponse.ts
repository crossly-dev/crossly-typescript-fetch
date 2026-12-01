import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontConsignmentIntakesItem,
  ListStorefrontConsignmentIntakesItemFromJSON,
  ListStorefrontConsignmentIntakesItemFromJSONTyped,
  ListStorefrontConsignmentIntakesItemToJSON,
} from './ListStorefrontConsignmentIntakesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStorefrontConsignmentIntakesResponse {
  /**
   * The rows.
   */
  data: Array<ListStorefrontConsignmentIntakesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStorefrontConsignmentIntakesResponseFromJSON(json: any): ListStorefrontConsignmentIntakesResponse {
  return ListStorefrontConsignmentIntakesResponseFromJSONTyped(json, false);
}

export function ListStorefrontConsignmentIntakesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontConsignmentIntakesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStorefrontConsignmentIntakesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStorefrontConsignmentIntakesResponseToJSON(value?: ListStorefrontConsignmentIntakesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStorefrontConsignmentIntakesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

