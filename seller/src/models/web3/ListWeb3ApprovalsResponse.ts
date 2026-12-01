import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3ApprovalsItem,
  ListWeb3ApprovalsItemFromJSON,
  ListWeb3ApprovalsItemFromJSONTyped,
  ListWeb3ApprovalsItemToJSON,
} from './ListWeb3ApprovalsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3ApprovalsResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3ApprovalsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3ApprovalsResponseFromJSON(json: any): ListWeb3ApprovalsResponse {
  return ListWeb3ApprovalsResponseFromJSONTyped(json, false);
}

export function ListWeb3ApprovalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3ApprovalsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3ApprovalsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3ApprovalsResponseToJSON(value?: ListWeb3ApprovalsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3ApprovalsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

