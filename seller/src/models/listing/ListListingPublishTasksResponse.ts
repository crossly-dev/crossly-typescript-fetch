import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingPublishTasksItem,
  ListListingPublishTasksItemFromJSON,
  ListListingPublishTasksItemFromJSONTyped,
  ListListingPublishTasksItemToJSON,
} from './ListListingPublishTasksItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListListingPublishTasksResponse {
  /**
   * The rows.
   */
  data: Array<ListListingPublishTasksItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListListingPublishTasksResponseFromJSON(json: any): ListListingPublishTasksResponse {
  return ListListingPublishTasksResponseFromJSONTyped(json, false);
}

export function ListListingPublishTasksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingPublishTasksResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListListingPublishTasksItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListListingPublishTasksResponseToJSON(value?: ListListingPublishTasksResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListListingPublishTasksItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

