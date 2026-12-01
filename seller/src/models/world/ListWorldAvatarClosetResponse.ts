import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldAvatarClosetItem,
  ListWorldAvatarClosetItemFromJSON,
  ListWorldAvatarClosetItemFromJSONTyped,
  ListWorldAvatarClosetItemToJSON,
} from './ListWorldAvatarClosetItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldAvatarClosetResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldAvatarClosetItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldAvatarClosetResponseFromJSON(json: any): ListWorldAvatarClosetResponse {
  return ListWorldAvatarClosetResponseFromJSONTyped(json, false);
}

export function ListWorldAvatarClosetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldAvatarClosetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldAvatarClosetItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldAvatarClosetResponseToJSON(value?: ListWorldAvatarClosetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldAvatarClosetItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

