import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingScheduledItem,
  ListListingScheduledItemFromJSON,
  ListListingScheduledItemFromJSONTyped,
  ListListingScheduledItemToJSON,
} from './ListListingScheduledItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListListingScheduledResponse {
  /**
   * The rows.
   */
  data: Array<ListListingScheduledItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListListingScheduledResponseFromJSON(json: any): ListListingScheduledResponse {
  return ListListingScheduledResponseFromJSONTyped(json, false);
}

export function ListListingScheduledResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingScheduledResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListListingScheduledItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListListingScheduledResponseToJSON(value?: ListListingScheduledResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListListingScheduledItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

