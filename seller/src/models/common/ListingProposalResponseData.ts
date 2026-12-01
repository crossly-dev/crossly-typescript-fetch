import { exists, mapValues } from '../../runtime.ts';
import {
  KindId,
  KindIdFromJSON,
  KindIdFromJSONTyped,
  KindIdToJSON,
} from './KindId.ts';
import {
  ListingProposalResponseDataCounts,
  ListingProposalResponseDataCountsFromJSON,
  ListingProposalResponseDataCountsFromJSONTyped,
  ListingProposalResponseDataCountsToJSON,
} from './ListingProposalResponseDataCounts.ts';
import {
  ListingProposalResponseDataFieldsItem,
  ListingProposalResponseDataFieldsItemFromJSON,
  ListingProposalResponseDataFieldsItemFromJSONTyped,
  ListingProposalResponseDataFieldsItemToJSON,
} from './ListingProposalResponseDataFieldsItem.ts';
import {
  ListingProposalResponseDataItems,
  ListingProposalResponseDataItemsFromJSON,
  ListingProposalResponseDataItemsFromJSONTyped,
  ListingProposalResponseDataItemsToJSON,
} from './ListingProposalResponseDataItems.ts';

export interface ListingProposalResponseData {
  items: Array<ListingProposalResponseDataItems>;
  id: string;
  source: ListingProposalResponseDataSourceEnum;
  status: ListingProposalResponseDataStatusEnum;
  label?: string | null;
  /**
   * AI improve's fields (empty for a staged proposal).
   */
  fields: Array<ListingProposalResponseDataFieldsItem>;
  instructions?: string | null;
  error?: string | null;
  listingCount: number;
  counts: ListingProposalResponseDataCounts;
  createdBy: KindId;
  workflowId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export enum ListingProposalResponseDataSourceEnum {
  Api = 'api',
  Manual = 'manual',
  Workflow = 'workflow',
  Mcp = 'mcp',
  AiBulk = 'ai_bulk'
}/**
*/
export enum ListingProposalResponseDataStatusEnum {
  Open = 'open',
  Failed = 'failed',
  Closed = 'closed',
  Generating = 'generating'
}

export function ListingProposalResponseDataFromJSON(json: any): ListingProposalResponseData {
  return ListingProposalResponseDataFromJSONTyped(json, false);
}

export function ListingProposalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListingProposalResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(ListingProposalResponseDataItemsFromJSON)),
    'id': json['id'],
    'source': json['source'],
    'status': json['status'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'fields': ((json['fields'] as Array<any>).map(ListingProposalResponseDataFieldsItemFromJSON)),
    'instructions': !exists(json, 'instructions') ? undefined : json['instructions'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'listingCount': json['listingCount'],
    'counts': ListingProposalResponseDataCountsFromJSON(json['counts']),
    'createdBy': KindIdFromJSON(json['createdBy']),
    'workflowId': !exists(json, 'workflowId') ? undefined : json['workflowId'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListingProposalResponseDataToJSON(value?: ListingProposalResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(ListingProposalResponseDataItemsToJSON)),
    'id': value.id,
    'source': value.source,
    'status': value.status,
    'label': value.label,
    'fields': ((value.fields as Array<any>).map(ListingProposalResponseDataFieldsItemToJSON)),
    'instructions': value.instructions,
    'error': value.error,
    'listingCount': value.listingCount,
    'counts': ListingProposalResponseDataCountsToJSON(value.counts),
    'createdBy': KindIdToJSON(value.createdBy),
    'workflowId': value.workflowId,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

