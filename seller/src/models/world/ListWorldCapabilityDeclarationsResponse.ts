import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldCapabilityDeclarationsItem,
  ListWorldCapabilityDeclarationsItemFromJSON,
  ListWorldCapabilityDeclarationsItemFromJSONTyped,
  ListWorldCapabilityDeclarationsItemToJSON,
} from './ListWorldCapabilityDeclarationsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldCapabilityDeclarationsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldCapabilityDeclarationsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldCapabilityDeclarationsResponseFromJSON(json: any): ListWorldCapabilityDeclarationsResponse {
  return ListWorldCapabilityDeclarationsResponseFromJSONTyped(json, false);
}

export function ListWorldCapabilityDeclarationsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCapabilityDeclarationsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldCapabilityDeclarationsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldCapabilityDeclarationsResponseToJSON(value?: ListWorldCapabilityDeclarationsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldCapabilityDeclarationsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

