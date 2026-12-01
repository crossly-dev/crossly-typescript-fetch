import { exists, mapValues } from '../../runtime.ts';
import {
  KindId,
  KindIdFromJSON,
  KindIdFromJSONTyped,
  KindIdToJSON,
} from '../common/KindId.ts';
import {
  ListListingProposalsItemFieldsItem,
  ListListingProposalsItemFieldsItemFromJSON,
  ListListingProposalsItemFieldsItemFromJSONTyped,
  ListListingProposalsItemFieldsItemToJSON,
} from './ListListingProposalsItemFieldsItem.ts';
import {
  ListingProposalResponseDataCounts,
  ListingProposalResponseDataCountsFromJSON,
  ListingProposalResponseDataCountsFromJSONTyped,
  ListingProposalResponseDataCountsToJSON,
} from '../common/ListingProposalResponseDataCounts.ts';

export interface ListListingProposalsItem {
  id: string;
  source: ListListingProposalsItemSourceEnum;
  status: ListListingProposalsItemStatusEnum;
  label?: string | null;
  /**
   * AI improve's fields (empty for a staged proposal).
   */
  fields: Array<ListListingProposalsItemFieldsItem>;
  instructions?: string | null;
  error?: string | null;
  listingCount: number;
  counts: ListingProposalResponseDataCounts;
  createdBy: KindId;
  workflowId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export enum ListListingProposalsItemSourceEnum {
  Api = 'api',
  Manual = 'manual',
  Workflow = 'workflow',
  Mcp = 'mcp',
  AiBulk = 'ai_bulk'
}/**
*/
export enum ListListingProposalsItemStatusEnum {
  Open = 'open',
  Failed = 'failed',
  Closed = 'closed',
  Generating = 'generating'
}

export function ListListingProposalsItemFromJSON(json: any): ListListingProposalsItem {
  return ListListingProposalsItemFromJSONTyped(json, false);
}

export function ListListingProposalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingProposalsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'source': json['source'],
    'status': json['status'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'fields': ((json['fields'] as Array<any>).map(ListListingProposalsItemFieldsItemFromJSON)),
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

export function ListListingProposalsItemToJSON(value?: ListListingProposalsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'source': value.source,
    'status': value.status,
    'label': value.label,
    'fields': ((value.fields as Array<any>).map(ListListingProposalsItemFieldsItemToJSON)),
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

