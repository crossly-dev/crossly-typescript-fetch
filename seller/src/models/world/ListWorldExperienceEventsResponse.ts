import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceEventsItem,
  ListWorldExperienceEventsItemFromJSON,
  ListWorldExperienceEventsItemFromJSONTyped,
  ListWorldExperienceEventsItemToJSON,
} from './ListWorldExperienceEventsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceEventsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceEventsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceEventsResponseFromJSON(json: any): ListWorldExperienceEventsResponse {
  return ListWorldExperienceEventsResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceEventsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceEventsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceEventsResponseToJSON(value?: ListWorldExperienceEventsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceEventsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

