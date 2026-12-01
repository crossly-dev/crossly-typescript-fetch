import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceModerationReportsItem,
  ListWorldExperienceModerationReportsItemFromJSON,
  ListWorldExperienceModerationReportsItemFromJSONTyped,
  ListWorldExperienceModerationReportsItemToJSON,
} from './ListWorldExperienceModerationReportsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceModerationReportsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceModerationReportsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceModerationReportsResponseFromJSON(json: any): ListWorldExperienceModerationReportsResponse {
  return ListWorldExperienceModerationReportsResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceModerationReportsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceModerationReportsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceModerationReportsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceModerationReportsResponseToJSON(value?: ListWorldExperienceModerationReportsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceModerationReportsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

