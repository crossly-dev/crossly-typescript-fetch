import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceRewardTopupsItem,
  ListWorldExperienceRewardTopupsItemFromJSON,
  ListWorldExperienceRewardTopupsItemFromJSONTyped,
  ListWorldExperienceRewardTopupsItemToJSON,
} from './ListWorldExperienceRewardTopupsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceRewardTopupsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceRewardTopupsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceRewardTopupsResponseFromJSON(json: any): ListWorldExperienceRewardTopupsResponse {
  return ListWorldExperienceRewardTopupsResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceRewardTopupsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceRewardTopupsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceRewardTopupsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceRewardTopupsResponseToJSON(value?: ListWorldExperienceRewardTopupsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceRewardTopupsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

