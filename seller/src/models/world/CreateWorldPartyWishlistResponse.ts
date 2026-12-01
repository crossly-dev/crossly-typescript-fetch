import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldPartyWishlistItem,
  CreateWorldPartyWishlistItemFromJSON,
  CreateWorldPartyWishlistItemFromJSONTyped,
  CreateWorldPartyWishlistItemToJSON,
} from './CreateWorldPartyWishlistItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface CreateWorldPartyWishlistResponse {
  /**
   * The rows.
   */
  data: Array<CreateWorldPartyWishlistItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function CreateWorldPartyWishlistResponseFromJSON(json: any): CreateWorldPartyWishlistResponse {
  return CreateWorldPartyWishlistResponseFromJSONTyped(json, false);
}

export function CreateWorldPartyWishlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyWishlistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(CreateWorldPartyWishlistItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function CreateWorldPartyWishlistResponseToJSON(value?: CreateWorldPartyWishlistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(CreateWorldPartyWishlistItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

