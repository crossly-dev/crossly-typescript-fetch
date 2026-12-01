import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceRewardLedgerItem,
  ListWorldExperienceRewardLedgerItemFromJSON,
  ListWorldExperienceRewardLedgerItemFromJSONTyped,
  ListWorldExperienceRewardLedgerItemToJSON,
} from './ListWorldExperienceRewardLedgerItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceRewardLedgerResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceRewardLedgerItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceRewardLedgerResponseFromJSON(json: any): ListWorldExperienceRewardLedgerResponse {
  return ListWorldExperienceRewardLedgerResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceRewardLedgerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceRewardLedgerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceRewardLedgerItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceRewardLedgerResponseToJSON(value?: ListWorldExperienceRewardLedgerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceRewardLedgerItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

