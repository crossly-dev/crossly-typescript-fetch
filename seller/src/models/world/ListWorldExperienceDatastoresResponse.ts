import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceDatastoresItem,
  ListWorldExperienceDatastoresItemFromJSON,
  ListWorldExperienceDatastoresItemFromJSONTyped,
  ListWorldExperienceDatastoresItemToJSON,
} from './ListWorldExperienceDatastoresItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceDatastoresResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceDatastoresItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceDatastoresResponseFromJSON(json: any): ListWorldExperienceDatastoresResponse {
  return ListWorldExperienceDatastoresResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceDatastoresResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceDatastoresResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceDatastoresItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceDatastoresResponseToJSON(value?: ListWorldExperienceDatastoresResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceDatastoresItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

