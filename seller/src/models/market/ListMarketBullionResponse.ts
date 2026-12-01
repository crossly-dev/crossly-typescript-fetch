import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketBullionItem,
  ListMarketBullionItemFromJSON,
  ListMarketBullionItemFromJSONTyped,
  ListMarketBullionItemToJSON,
} from './ListMarketBullionItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListMarketBullionResponse {
  /**
   * The rows.
   */
  data: Array<ListMarketBullionItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListMarketBullionResponseFromJSON(json: any): ListMarketBullionResponse {
  return ListMarketBullionResponseFromJSONTyped(json, false);
}

export function ListMarketBullionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketBullionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListMarketBullionItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListMarketBullionResponseToJSON(value?: ListMarketBullionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListMarketBullionItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

