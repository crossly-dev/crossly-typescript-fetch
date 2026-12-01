import { exists, mapValues } from '../../runtime.ts';
import {
  ListProfileMilestonesItem,
  ListProfileMilestonesItemFromJSON,
  ListProfileMilestonesItemFromJSONTyped,
  ListProfileMilestonesItemToJSON,
} from './ListProfileMilestonesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListProfileMilestonesResponse {
  /**
   * The rows.
   */
  data: Array<ListProfileMilestonesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListProfileMilestonesResponseFromJSON(json: any): ListProfileMilestonesResponse {
  return ListProfileMilestonesResponseFromJSONTyped(json, false);
}

export function ListProfileMilestonesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileMilestonesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListProfileMilestonesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListProfileMilestonesResponseToJSON(value?: ListProfileMilestonesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListProfileMilestonesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

