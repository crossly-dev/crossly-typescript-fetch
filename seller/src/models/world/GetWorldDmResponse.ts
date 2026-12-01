import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldDmItem,
  GetWorldDmItemFromJSON,
  GetWorldDmItemFromJSONTyped,
  GetWorldDmItemToJSON,
} from './GetWorldDmItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface GetWorldDmResponse {
  /**
   * The rows.
   */
  data: Array<GetWorldDmItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function GetWorldDmResponseFromJSON(json: any): GetWorldDmResponse {
  return GetWorldDmResponseFromJSONTyped(json, false);
}

export function GetWorldDmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldDmResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(GetWorldDmItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function GetWorldDmResponseToJSON(value?: GetWorldDmResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(GetWorldDmItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

