import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceConfigVersionsItem,
  ListWorldExperienceConfigVersionsItemFromJSON,
  ListWorldExperienceConfigVersionsItemFromJSONTyped,
  ListWorldExperienceConfigVersionsItemToJSON,
} from './ListWorldExperienceConfigVersionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceConfigVersionsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceConfigVersionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceConfigVersionsResponseFromJSON(json: any): ListWorldExperienceConfigVersionsResponse {
  return ListWorldExperienceConfigVersionsResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceConfigVersionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceConfigVersionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceConfigVersionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceConfigVersionsResponseToJSON(value?: ListWorldExperienceConfigVersionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceConfigVersionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

