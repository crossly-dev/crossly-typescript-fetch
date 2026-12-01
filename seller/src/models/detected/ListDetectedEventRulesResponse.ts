import { exists, mapValues } from '../../runtime.ts';
import {
  ListDetectedEventRulesItem,
  ListDetectedEventRulesItemFromJSON,
  ListDetectedEventRulesItemFromJSONTyped,
  ListDetectedEventRulesItemToJSON,
} from './ListDetectedEventRulesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListDetectedEventRulesResponse {
  /**
   * The rows.
   */
  data: Array<ListDetectedEventRulesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListDetectedEventRulesResponseFromJSON(json: any): ListDetectedEventRulesResponse {
  return ListDetectedEventRulesResponseFromJSONTyped(json, false);
}

export function ListDetectedEventRulesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventRulesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListDetectedEventRulesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListDetectedEventRulesResponseToJSON(value?: ListDetectedEventRulesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListDetectedEventRulesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

