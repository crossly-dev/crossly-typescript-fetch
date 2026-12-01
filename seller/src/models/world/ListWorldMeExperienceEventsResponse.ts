import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldMeExperienceEventsItem,
  ListWorldMeExperienceEventsItemFromJSON,
  ListWorldMeExperienceEventsItemFromJSONTyped,
  ListWorldMeExperienceEventsItemToJSON,
} from './ListWorldMeExperienceEventsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldMeExperienceEventsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldMeExperienceEventsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldMeExperienceEventsResponseFromJSON(json: any): ListWorldMeExperienceEventsResponse {
  return ListWorldMeExperienceEventsResponseFromJSONTyped(json, false);
}

export function ListWorldMeExperienceEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMeExperienceEventsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldMeExperienceEventsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldMeExperienceEventsResponseToJSON(value?: ListWorldMeExperienceEventsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldMeExperienceEventsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

