import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialPublicOffersItem,
  ListSpatialPublicOffersItemFromJSON,
  ListSpatialPublicOffersItemFromJSONTyped,
  ListSpatialPublicOffersItemToJSON,
} from './ListSpatialPublicOffersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSpatialPublicOffersResponse {
  /**
   * The rows.
   */
  data: Array<ListSpatialPublicOffersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSpatialPublicOffersResponseFromJSON(json: any): ListSpatialPublicOffersResponse {
  return ListSpatialPublicOffersResponseFromJSONTyped(json, false);
}

export function ListSpatialPublicOffersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialPublicOffersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSpatialPublicOffersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSpatialPublicOffersResponseToJSON(value?: ListSpatialPublicOffersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSpatialPublicOffersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

