import { exists, mapValues } from '../../runtime.ts';
import {
  ListCbxCampaignPayoutsItem,
  ListCbxCampaignPayoutsItemFromJSON,
  ListCbxCampaignPayoutsItemFromJSONTyped,
  ListCbxCampaignPayoutsItemToJSON,
} from './ListCbxCampaignPayoutsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCbxCampaignPayoutsResponse {
  /**
   * The rows.
   */
  data: Array<ListCbxCampaignPayoutsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCbxCampaignPayoutsResponseFromJSON(json: any): ListCbxCampaignPayoutsResponse {
  return ListCbxCampaignPayoutsResponseFromJSONTyped(json, false);
}

export function ListCbxCampaignPayoutsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxCampaignPayoutsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCbxCampaignPayoutsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCbxCampaignPayoutsResponseToJSON(value?: ListCbxCampaignPayoutsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCbxCampaignPayoutsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

