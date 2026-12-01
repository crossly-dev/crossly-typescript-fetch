import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontsItem,
  ListStorefrontsItemFromJSON,
  ListStorefrontsItemFromJSONTyped,
  ListStorefrontsItemToJSON,
} from './ListStorefrontsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStorefrontsResponse {
  /**
   * The rows.
   */
  data: Array<ListStorefrontsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStorefrontsResponseFromJSON(json: any): ListStorefrontsResponse {
  return ListStorefrontsResponseFromJSONTyped(json, false);
}

export function ListStorefrontsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStorefrontsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStorefrontsResponseToJSON(value?: ListStorefrontsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStorefrontsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

