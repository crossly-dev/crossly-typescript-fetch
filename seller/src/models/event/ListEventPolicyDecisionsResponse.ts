import { exists, mapValues } from '../../runtime.ts';
import {
  ListEventPolicyDecisionsItem,
  ListEventPolicyDecisionsItemFromJSON,
  ListEventPolicyDecisionsItemFromJSONTyped,
  ListEventPolicyDecisionsItemToJSON,
} from './ListEventPolicyDecisionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListEventPolicyDecisionsResponse {
  /**
   * The rows.
   */
  data: Array<ListEventPolicyDecisionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListEventPolicyDecisionsResponseFromJSON(json: any): ListEventPolicyDecisionsResponse {
  return ListEventPolicyDecisionsResponseFromJSONTyped(json, false);
}

export function ListEventPolicyDecisionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListEventPolicyDecisionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListEventPolicyDecisionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListEventPolicyDecisionsResponseToJSON(value?: ListEventPolicyDecisionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListEventPolicyDecisionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

