import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencePlaceCollabScriptsItem,
  ListWorldExperiencePlaceCollabScriptsItemFromJSON,
  ListWorldExperiencePlaceCollabScriptsItemFromJSONTyped,
  ListWorldExperiencePlaceCollabScriptsItemToJSON,
} from './ListWorldExperiencePlaceCollabScriptsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperiencePlaceCollabScriptsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperiencePlaceCollabScriptsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperiencePlaceCollabScriptsResponseFromJSON(json: any): ListWorldExperiencePlaceCollabScriptsResponse {
  return ListWorldExperiencePlaceCollabScriptsResponseFromJSONTyped(json, false);
}

export function ListWorldExperiencePlaceCollabScriptsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlaceCollabScriptsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperiencePlaceCollabScriptsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperiencePlaceCollabScriptsResponseToJSON(value?: ListWorldExperiencePlaceCollabScriptsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperiencePlaceCollabScriptsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

