import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldCollaborationsItem,
  ListWorldCollaborationsItemFromJSON,
  ListWorldCollaborationsItemFromJSONTyped,
  ListWorldCollaborationsItemToJSON,
} from './ListWorldCollaborationsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldCollaborationsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldCollaborationsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldCollaborationsResponseFromJSON(json: any): ListWorldCollaborationsResponse {
  return ListWorldCollaborationsResponseFromJSONTyped(json, false);
}

export function ListWorldCollaborationsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCollaborationsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldCollaborationsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldCollaborationsResponseToJSON(value?: ListWorldCollaborationsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldCollaborationsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

