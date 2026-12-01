import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceEventUpcomingItem,
  ListWorldExperienceEventUpcomingItemFromJSON,
  ListWorldExperienceEventUpcomingItemFromJSONTyped,
  ListWorldExperienceEventUpcomingItemToJSON,
} from './ListWorldExperienceEventUpcomingItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceEventUpcomingResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceEventUpcomingItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceEventUpcomingResponseFromJSON(json: any): ListWorldExperienceEventUpcomingResponse {
  return ListWorldExperienceEventUpcomingResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceEventUpcomingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceEventUpcomingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceEventUpcomingItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceEventUpcomingResponseToJSON(value?: ListWorldExperienceEventUpcomingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceEventUpcomingItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

