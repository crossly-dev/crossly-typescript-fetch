import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldPromotedItem,
  ListWorldPromotedItemFromJSON,
  ListWorldPromotedItemFromJSONTyped,
  ListWorldPromotedItemToJSON,
} from './ListWorldPromotedItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldPromotedResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldPromotedItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldPromotedResponseFromJSON(json: any): ListWorldPromotedResponse {
  return ListWorldPromotedResponseFromJSONTyped(json, false);
}

export function ListWorldPromotedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPromotedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldPromotedItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldPromotedResponseToJSON(value?: ListWorldPromotedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldPromotedItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

