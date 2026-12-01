import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencesItem,
  ListWorldExperiencesItemFromJSON,
  ListWorldExperiencesItemFromJSONTyped,
  ListWorldExperiencesItemToJSON,
} from './ListWorldExperiencesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperiencesResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperiencesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperiencesResponseFromJSON(json: any): ListWorldExperiencesResponse {
  return ListWorldExperiencesResponseFromJSONTyped(json, false);
}

export function ListWorldExperiencesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperiencesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperiencesResponseToJSON(value?: ListWorldExperiencesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperiencesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

