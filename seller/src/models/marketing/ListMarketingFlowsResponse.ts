import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketingFlowsItem,
  ListMarketingFlowsItemFromJSON,
  ListMarketingFlowsItemFromJSONTyped,
  ListMarketingFlowsItemToJSON,
} from './ListMarketingFlowsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListMarketingFlowsResponse {
  /**
   * The rows.
   */
  data: Array<ListMarketingFlowsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListMarketingFlowsResponseFromJSON(json: any): ListMarketingFlowsResponse {
  return ListMarketingFlowsResponseFromJSONTyped(json, false);
}

export function ListMarketingFlowsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingFlowsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListMarketingFlowsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListMarketingFlowsResponseToJSON(value?: ListMarketingFlowsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListMarketingFlowsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

