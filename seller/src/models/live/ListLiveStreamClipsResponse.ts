import { exists, mapValues } from '../../runtime.ts';
import {
  ListLiveStreamClipsItem,
  ListLiveStreamClipsItemFromJSON,
  ListLiveStreamClipsItemFromJSONTyped,
  ListLiveStreamClipsItemToJSON,
} from './ListLiveStreamClipsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListLiveStreamClipsResponse {
  /**
   * The rows.
   */
  data: Array<ListLiveStreamClipsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListLiveStreamClipsResponseFromJSON(json: any): ListLiveStreamClipsResponse {
  return ListLiveStreamClipsResponseFromJSONTyped(json, false);
}

export function ListLiveStreamClipsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveStreamClipsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListLiveStreamClipsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListLiveStreamClipsResponseToJSON(value?: ListLiveStreamClipsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListLiveStreamClipsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

