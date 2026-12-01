import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontConsignmentConsignorsItem,
  ListStorefrontConsignmentConsignorsItemFromJSON,
  ListStorefrontConsignmentConsignorsItemFromJSONTyped,
  ListStorefrontConsignmentConsignorsItemToJSON,
} from './ListStorefrontConsignmentConsignorsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStorefrontConsignmentConsignorsResponse {
  /**
   * The rows.
   */
  data: Array<ListStorefrontConsignmentConsignorsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStorefrontConsignmentConsignorsResponseFromJSON(json: any): ListStorefrontConsignmentConsignorsResponse {
  return ListStorefrontConsignmentConsignorsResponseFromJSONTyped(json, false);
}

export function ListStorefrontConsignmentConsignorsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontConsignmentConsignorsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStorefrontConsignmentConsignorsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStorefrontConsignmentConsignorsResponseToJSON(value?: ListStorefrontConsignmentConsignorsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStorefrontConsignmentConsignorsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

