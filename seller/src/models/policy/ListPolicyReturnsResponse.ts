import { exists, mapValues } from '../../runtime.ts';
import {
  ListPolicyReturnsItem,
  ListPolicyReturnsItemFromJSON,
  ListPolicyReturnsItemFromJSONTyped,
  ListPolicyReturnsItemToJSON,
} from './ListPolicyReturnsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListPolicyReturnsResponse {
  /**
   * The rows.
   */
  data: Array<ListPolicyReturnsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListPolicyReturnsResponseFromJSON(json: any): ListPolicyReturnsResponse {
  return ListPolicyReturnsResponseFromJSONTyped(json, false);
}

export function ListPolicyReturnsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPolicyReturnsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListPolicyReturnsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListPolicyReturnsResponseToJSON(value?: ListPolicyReturnsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListPolicyReturnsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

