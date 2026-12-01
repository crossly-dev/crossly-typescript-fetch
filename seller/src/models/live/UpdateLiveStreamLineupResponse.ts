import { exists, mapValues } from '../../runtime.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';
import {
  UpdateLiveStreamLineupItem,
  UpdateLiveStreamLineupItemFromJSON,
  UpdateLiveStreamLineupItemFromJSONTyped,
  UpdateLiveStreamLineupItemToJSON,
} from './UpdateLiveStreamLineupItem.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface UpdateLiveStreamLineupResponse {
  /**
   * The rows.
   */
  data: Array<UpdateLiveStreamLineupItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function UpdateLiveStreamLineupResponseFromJSON(json: any): UpdateLiveStreamLineupResponse {
  return UpdateLiveStreamLineupResponseFromJSONTyped(json, false);
}

export function UpdateLiveStreamLineupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveStreamLineupResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(UpdateLiveStreamLineupItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function UpdateLiveStreamLineupResponseToJSON(value?: UpdateLiveStreamLineupResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(UpdateLiveStreamLineupItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

