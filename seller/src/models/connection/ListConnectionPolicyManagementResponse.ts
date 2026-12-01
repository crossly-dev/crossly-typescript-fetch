import { exists, mapValues } from '../../runtime.ts';
import {
  ListConnectionPolicyManagementItem,
  ListConnectionPolicyManagementItemFromJSON,
  ListConnectionPolicyManagementItemFromJSONTyped,
  ListConnectionPolicyManagementItemToJSON,
} from './ListConnectionPolicyManagementItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListConnectionPolicyManagementResponse {
  /**
   * The rows.
   */
  data: Array<ListConnectionPolicyManagementItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListConnectionPolicyManagementResponseFromJSON(json: any): ListConnectionPolicyManagementResponse {
  return ListConnectionPolicyManagementResponseFromJSONTyped(json, false);
}

export function ListConnectionPolicyManagementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionPolicyManagementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListConnectionPolicyManagementItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListConnectionPolicyManagementResponseToJSON(value?: ListConnectionPolicyManagementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListConnectionPolicyManagementItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

