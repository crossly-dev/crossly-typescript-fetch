import { exists, mapValues } from '../../runtime.ts';
import {
  ListCbxDisbursementRulesItem,
  ListCbxDisbursementRulesItemFromJSON,
  ListCbxDisbursementRulesItemFromJSONTyped,
  ListCbxDisbursementRulesItemToJSON,
} from './ListCbxDisbursementRulesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCbxDisbursementRulesResponse {
  /**
   * The rows.
   */
  data: Array<ListCbxDisbursementRulesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCbxDisbursementRulesResponseFromJSON(json: any): ListCbxDisbursementRulesResponse {
  return ListCbxDisbursementRulesResponseFromJSONTyped(json, false);
}

export function ListCbxDisbursementRulesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxDisbursementRulesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCbxDisbursementRulesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCbxDisbursementRulesResponseToJSON(value?: ListCbxDisbursementRulesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCbxDisbursementRulesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

