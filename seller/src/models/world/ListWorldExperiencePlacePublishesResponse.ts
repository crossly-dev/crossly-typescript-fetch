import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencePlacePublishesItem,
  ListWorldExperiencePlacePublishesItemFromJSON,
  ListWorldExperiencePlacePublishesItemFromJSONTyped,
  ListWorldExperiencePlacePublishesItemToJSON,
} from './ListWorldExperiencePlacePublishesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperiencePlacePublishesResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperiencePlacePublishesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperiencePlacePublishesResponseFromJSON(json: any): ListWorldExperiencePlacePublishesResponse {
  return ListWorldExperiencePlacePublishesResponseFromJSONTyped(json, false);
}

export function ListWorldExperiencePlacePublishesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlacePublishesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperiencePlacePublishesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperiencePlacePublishesResponseToJSON(value?: ListWorldExperiencePlacePublishesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperiencePlacePublishesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

