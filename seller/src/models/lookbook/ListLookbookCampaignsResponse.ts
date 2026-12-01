import { exists, mapValues } from '../../runtime.ts';
import {
  ListLookbookCampaignsItem,
  ListLookbookCampaignsItemFromJSON,
  ListLookbookCampaignsItemFromJSONTyped,
  ListLookbookCampaignsItemToJSON,
} from './ListLookbookCampaignsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListLookbookCampaignsResponse {
  /**
   * The rows.
   */
  data: Array<ListLookbookCampaignsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListLookbookCampaignsResponseFromJSON(json: any): ListLookbookCampaignsResponse {
  return ListLookbookCampaignsResponseFromJSONTyped(json, false);
}

export function ListLookbookCampaignsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLookbookCampaignsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListLookbookCampaignsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListLookbookCampaignsResponseToJSON(value?: ListLookbookCampaignsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListLookbookCampaignsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

