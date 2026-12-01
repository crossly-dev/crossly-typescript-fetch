import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencePlacePackagesItem,
  ListWorldExperiencePlacePackagesItemFromJSON,
  ListWorldExperiencePlacePackagesItemFromJSONTyped,
  ListWorldExperiencePlacePackagesItemToJSON,
} from './ListWorldExperiencePlacePackagesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperiencePlacePackagesResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperiencePlacePackagesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperiencePlacePackagesResponseFromJSON(json: any): ListWorldExperiencePlacePackagesResponse {
  return ListWorldExperiencePlacePackagesResponseFromJSONTyped(json, false);
}

export function ListWorldExperiencePlacePackagesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlacePackagesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperiencePlacePackagesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperiencePlacePackagesResponseToJSON(value?: ListWorldExperiencePlacePackagesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperiencePlacePackagesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

