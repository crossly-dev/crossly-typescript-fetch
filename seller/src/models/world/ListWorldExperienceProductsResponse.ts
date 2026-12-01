import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceProductsItem,
  ListWorldExperienceProductsItemFromJSON,
  ListWorldExperienceProductsItemFromJSONTyped,
  ListWorldExperienceProductsItemToJSON,
} from './ListWorldExperienceProductsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceProductsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceProductsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceProductsResponseFromJSON(json: any): ListWorldExperienceProductsResponse {
  return ListWorldExperienceProductsResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceProductsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceProductsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceProductsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceProductsResponseToJSON(value?: ListWorldExperienceProductsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceProductsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

