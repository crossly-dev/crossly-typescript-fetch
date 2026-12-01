import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontTeamAccessItem,
  ListStorefrontTeamAccessItemFromJSON,
  ListStorefrontTeamAccessItemFromJSONTyped,
  ListStorefrontTeamAccessItemToJSON,
} from './ListStorefrontTeamAccessItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStorefrontTeamAccessResponse {
  /**
   * The rows.
   */
  data: Array<ListStorefrontTeamAccessItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStorefrontTeamAccessResponseFromJSON(json: any): ListStorefrontTeamAccessResponse {
  return ListStorefrontTeamAccessResponseFromJSONTyped(json, false);
}

export function ListStorefrontTeamAccessResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontTeamAccessResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStorefrontTeamAccessItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStorefrontTeamAccessResponseToJSON(value?: ListStorefrontTeamAccessResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStorefrontTeamAccessItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

