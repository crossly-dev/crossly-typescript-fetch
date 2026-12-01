import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldOutfitsItem,
  ListWorldOutfitsItemFromJSON,
  ListWorldOutfitsItemFromJSONTyped,
  ListWorldOutfitsItemToJSON,
} from './ListWorldOutfitsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldOutfitsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldOutfitsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldOutfitsResponseFromJSON(json: any): ListWorldOutfitsResponse {
  return ListWorldOutfitsResponseFromJSONTyped(json, false);
}

export function ListWorldOutfitsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldOutfitsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldOutfitsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldOutfitsResponseToJSON(value?: ListWorldOutfitsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldOutfitsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

