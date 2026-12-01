import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontStoryArchiveItem,
  ListStorefrontStoryArchiveItemFromJSON,
  ListStorefrontStoryArchiveItemFromJSONTyped,
  ListStorefrontStoryArchiveItemToJSON,
} from './ListStorefrontStoryArchiveItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStorefrontStoryArchiveResponse {
  /**
   * The rows.
   */
  data: Array<ListStorefrontStoryArchiveItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStorefrontStoryArchiveResponseFromJSON(json: any): ListStorefrontStoryArchiveResponse {
  return ListStorefrontStoryArchiveResponseFromJSONTyped(json, false);
}

export function ListStorefrontStoryArchiveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontStoryArchiveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStorefrontStoryArchiveItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStorefrontStoryArchiveResponseToJSON(value?: ListStorefrontStoryArchiveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStorefrontStoryArchiveItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

