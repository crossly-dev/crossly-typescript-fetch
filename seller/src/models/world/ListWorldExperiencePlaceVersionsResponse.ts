import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencePlaceVersionsItem,
  ListWorldExperiencePlaceVersionsItemFromJSON,
  ListWorldExperiencePlaceVersionsItemFromJSONTyped,
  ListWorldExperiencePlaceVersionsItemToJSON,
} from './ListWorldExperiencePlaceVersionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperiencePlaceVersionsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperiencePlaceVersionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperiencePlaceVersionsResponseFromJSON(json: any): ListWorldExperiencePlaceVersionsResponse {
  return ListWorldExperiencePlaceVersionsResponseFromJSONTyped(json, false);
}

export function ListWorldExperiencePlaceVersionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlaceVersionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperiencePlaceVersionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperiencePlaceVersionsResponseToJSON(value?: ListWorldExperiencePlaceVersionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperiencePlaceVersionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

