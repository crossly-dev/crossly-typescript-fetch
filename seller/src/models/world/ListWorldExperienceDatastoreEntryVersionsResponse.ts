import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceDatastoreEntryVersionsItem,
  ListWorldExperienceDatastoreEntryVersionsItemFromJSON,
  ListWorldExperienceDatastoreEntryVersionsItemFromJSONTyped,
  ListWorldExperienceDatastoreEntryVersionsItemToJSON,
} from './ListWorldExperienceDatastoreEntryVersionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceDatastoreEntryVersionsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceDatastoreEntryVersionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceDatastoreEntryVersionsResponseFromJSON(json: any): ListWorldExperienceDatastoreEntryVersionsResponse {
  return ListWorldExperienceDatastoreEntryVersionsResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceDatastoreEntryVersionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceDatastoreEntryVersionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceDatastoreEntryVersionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceDatastoreEntryVersionsResponseToJSON(value?: ListWorldExperienceDatastoreEntryVersionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceDatastoreEntryVersionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

