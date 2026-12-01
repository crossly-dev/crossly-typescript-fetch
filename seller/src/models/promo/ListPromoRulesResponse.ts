import { exists, mapValues } from '../../runtime.ts';
import {
  ListPromoRulesItem,
  ListPromoRulesItemFromJSON,
  ListPromoRulesItemFromJSONTyped,
  ListPromoRulesItemToJSON,
} from './ListPromoRulesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListPromoRulesResponse {
  /**
   * The rows.
   */
  data: Array<ListPromoRulesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListPromoRulesResponseFromJSON(json: any): ListPromoRulesResponse {
  return ListPromoRulesResponseFromJSONTyped(json, false);
}

export function ListPromoRulesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPromoRulesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListPromoRulesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListPromoRulesResponseToJSON(value?: ListPromoRulesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListPromoRulesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

