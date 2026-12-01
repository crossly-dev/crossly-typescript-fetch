import { exists, mapValues } from '../../runtime.ts';
import {
  ListStreetEventsItem,
  ListStreetEventsItemFromJSON,
  ListStreetEventsItemFromJSONTyped,
  ListStreetEventsItemToJSON,
} from './ListStreetEventsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStreetEventsResponse {
  /**
   * The rows.
   */
  data: Array<ListStreetEventsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStreetEventsResponseFromJSON(json: any): ListStreetEventsResponse {
  return ListStreetEventsResponseFromJSONTyped(json, false);
}

export function ListStreetEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStreetEventsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStreetEventsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStreetEventsResponseToJSON(value?: ListStreetEventsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStreetEventsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

