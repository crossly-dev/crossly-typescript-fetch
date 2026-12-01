import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldParentalChildrenItem,
  ListWorldParentalChildrenItemFromJSON,
  ListWorldParentalChildrenItemFromJSONTyped,
  ListWorldParentalChildrenItemToJSON,
} from './ListWorldParentalChildrenItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldParentalChildrenResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldParentalChildrenItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldParentalChildrenResponseFromJSON(json: any): ListWorldParentalChildrenResponse {
  return ListWorldParentalChildrenResponseFromJSONTyped(json, false);
}

export function ListWorldParentalChildrenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldParentalChildrenResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldParentalChildrenItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldParentalChildrenResponseToJSON(value?: ListWorldParentalChildrenResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldParentalChildrenItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

