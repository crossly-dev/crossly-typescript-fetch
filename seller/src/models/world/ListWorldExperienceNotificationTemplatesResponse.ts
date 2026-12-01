import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceNotificationTemplatesItem,
  ListWorldExperienceNotificationTemplatesItemFromJSON,
  ListWorldExperienceNotificationTemplatesItemFromJSONTyped,
  ListWorldExperienceNotificationTemplatesItemToJSON,
} from './ListWorldExperienceNotificationTemplatesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceNotificationTemplatesResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceNotificationTemplatesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceNotificationTemplatesResponseFromJSON(json: any): ListWorldExperienceNotificationTemplatesResponse {
  return ListWorldExperienceNotificationTemplatesResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceNotificationTemplatesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceNotificationTemplatesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceNotificationTemplatesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceNotificationTemplatesResponseToJSON(value?: ListWorldExperienceNotificationTemplatesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceNotificationTemplatesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

