import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceExperimentsItem,
  ListWorldExperienceExperimentsItemFromJSON,
  ListWorldExperienceExperimentsItemFromJSONTyped,
  ListWorldExperienceExperimentsItemToJSON,
} from './ListWorldExperienceExperimentsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceExperimentsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceExperimentsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceExperimentsResponseFromJSON(json: any): ListWorldExperienceExperimentsResponse {
  return ListWorldExperienceExperimentsResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceExperimentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceExperimentsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceExperimentsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceExperimentsResponseToJSON(value?: ListWorldExperienceExperimentsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceExperimentsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

