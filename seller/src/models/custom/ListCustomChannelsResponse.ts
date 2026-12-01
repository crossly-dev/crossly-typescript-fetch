import { exists, mapValues } from '../../runtime.ts';
import {
  ListCustomChannelsItem,
  ListCustomChannelsItemFromJSON,
  ListCustomChannelsItemFromJSONTyped,
  ListCustomChannelsItemToJSON,
} from './ListCustomChannelsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCustomChannelsResponse {
  /**
   * The rows.
   */
  data: Array<ListCustomChannelsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCustomChannelsResponseFromJSON(json: any): ListCustomChannelsResponse {
  return ListCustomChannelsResponseFromJSONTyped(json, false);
}

export function ListCustomChannelsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCustomChannelsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCustomChannelsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCustomChannelsResponseToJSON(value?: ListCustomChannelsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCustomChannelsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

