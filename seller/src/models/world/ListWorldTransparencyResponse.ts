import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldTransparencyItem,
  ListWorldTransparencyItemFromJSON,
  ListWorldTransparencyItemFromJSONTyped,
  ListWorldTransparencyItemToJSON,
} from './ListWorldTransparencyItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldTransparencyResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldTransparencyItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldTransparencyResponseFromJSON(json: any): ListWorldTransparencyResponse {
  return ListWorldTransparencyResponseFromJSONTyped(json, false);
}

export function ListWorldTransparencyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTransparencyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldTransparencyItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldTransparencyResponseToJSON(value?: ListWorldTransparencyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldTransparencyItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

