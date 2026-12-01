import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketingSegmentsItem,
  ListMarketingSegmentsItemFromJSON,
  ListMarketingSegmentsItemFromJSONTyped,
  ListMarketingSegmentsItemToJSON,
} from './ListMarketingSegmentsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListMarketingSegmentsResponse {
  /**
   * The rows.
   */
  data: Array<ListMarketingSegmentsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListMarketingSegmentsResponseFromJSON(json: any): ListMarketingSegmentsResponse {
  return ListMarketingSegmentsResponseFromJSONTyped(json, false);
}

export function ListMarketingSegmentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingSegmentsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListMarketingSegmentsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListMarketingSegmentsResponseToJSON(value?: ListMarketingSegmentsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListMarketingSegmentsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

