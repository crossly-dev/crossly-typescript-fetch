import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceBansItem,
  ListWorldExperienceBansItemFromJSON,
  ListWorldExperienceBansItemFromJSONTyped,
  ListWorldExperienceBansItemToJSON,
} from './ListWorldExperienceBansItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceBansResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceBansItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceBansResponseFromJSON(json: any): ListWorldExperienceBansResponse {
  return ListWorldExperienceBansResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceBansResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceBansResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceBansItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceBansResponseToJSON(value?: ListWorldExperienceBansResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceBansItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

