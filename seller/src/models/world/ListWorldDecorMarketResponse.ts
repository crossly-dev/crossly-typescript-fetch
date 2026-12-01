import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldDecorMarketItem,
  ListWorldDecorMarketItemFromJSON,
  ListWorldDecorMarketItemFromJSONTyped,
  ListWorldDecorMarketItemToJSON,
} from './ListWorldDecorMarketItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldDecorMarketResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldDecorMarketItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldDecorMarketResponseFromJSON(json: any): ListWorldDecorMarketResponse {
  return ListWorldDecorMarketResponseFromJSONTyped(json, false);
}

export function ListWorldDecorMarketResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorMarketResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldDecorMarketItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldDecorMarketResponseToJSON(value?: ListWorldDecorMarketResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldDecorMarketItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

