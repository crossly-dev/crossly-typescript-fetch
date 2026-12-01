import { exists, mapValues } from '../../runtime.ts';
import {
  ListStoryAutoItem,
  ListStoryAutoItemFromJSON,
  ListStoryAutoItemFromJSONTyped,
  ListStoryAutoItemToJSON,
} from './ListStoryAutoItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStoryAutoResponse {
  /**
   * The rows.
   */
  data: Array<ListStoryAutoItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStoryAutoResponseFromJSON(json: any): ListStoryAutoResponse {
  return ListStoryAutoResponseFromJSONTyped(json, false);
}

export function ListStoryAutoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStoryAutoResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStoryAutoItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStoryAutoResponseToJSON(value?: ListStoryAutoResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStoryAutoItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

