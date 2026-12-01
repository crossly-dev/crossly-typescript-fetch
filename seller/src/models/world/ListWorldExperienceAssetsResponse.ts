import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceAssetsItem,
  ListWorldExperienceAssetsItemFromJSON,
  ListWorldExperienceAssetsItemFromJSONTyped,
  ListWorldExperienceAssetsItemToJSON,
} from './ListWorldExperienceAssetsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceAssetsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceAssetsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceAssetsResponseFromJSON(json: any): ListWorldExperienceAssetsResponse {
  return ListWorldExperienceAssetsResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceAssetsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceAssetsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceAssetsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceAssetsResponseToJSON(value?: ListWorldExperienceAssetsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceAssetsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

