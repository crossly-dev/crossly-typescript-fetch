import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceAlertsItem,
  ListWorldExperienceAlertsItemFromJSON,
  ListWorldExperienceAlertsItemFromJSONTyped,
  ListWorldExperienceAlertsItemToJSON,
} from './ListWorldExperienceAlertsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceAlertsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceAlertsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceAlertsResponseFromJSON(json: any): ListWorldExperienceAlertsResponse {
  return ListWorldExperienceAlertsResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceAlertsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceAlertsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceAlertsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceAlertsResponseToJSON(value?: ListWorldExperienceAlertsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceAlertsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

