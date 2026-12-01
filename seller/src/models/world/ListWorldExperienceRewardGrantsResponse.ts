import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceRewardGrantsItem,
  ListWorldExperienceRewardGrantsItemFromJSON,
  ListWorldExperienceRewardGrantsItemFromJSONTyped,
  ListWorldExperienceRewardGrantsItemToJSON,
} from './ListWorldExperienceRewardGrantsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceRewardGrantsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceRewardGrantsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceRewardGrantsResponseFromJSON(json: any): ListWorldExperienceRewardGrantsResponse {
  return ListWorldExperienceRewardGrantsResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceRewardGrantsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceRewardGrantsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceRewardGrantsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceRewardGrantsResponseToJSON(value?: ListWorldExperienceRewardGrantsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceRewardGrantsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

