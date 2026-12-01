import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingProposalApplyResponseDataProposalFieldsItem,
  CreateListingProposalApplyResponseDataProposalFieldsItemFromJSON,
  CreateListingProposalApplyResponseDataProposalFieldsItemFromJSONTyped,
  CreateListingProposalApplyResponseDataProposalFieldsItemToJSON,
} from './CreateListingProposalApplyResponseDataProposalFieldsItem.ts';
import {
  KindId,
  KindIdFromJSON,
  KindIdFromJSONTyped,
  KindIdToJSON,
} from '../common/KindId.ts';
import {
  ListingProposalResponseDataCounts,
  ListingProposalResponseDataCountsFromJSON,
  ListingProposalResponseDataCountsFromJSONTyped,
  ListingProposalResponseDataCountsToJSON,
} from '../common/ListingProposalResponseDataCounts.ts';

export interface CreateListingProposalApplyResponseDataProposal {
  items: Array<{ [key: string]: any; }>;
  id: string;
  source: CreateListingProposalApplyResponseDataProposalSourceEnum;
  status: CreateListingProposalApplyResponseDataProposalStatusEnum;
  label?: string | null;
  /**
   * AI improve's fields (empty for a staged proposal).
   */
  fields: Array<CreateListingProposalApplyResponseDataProposalFieldsItem>;
  instructions?: string | null;
  error?: string | null;
  listingCount: number;
  counts: ListingProposalResponseDataCounts;
  createdBy: KindId;
  workflowId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export enum CreateListingProposalApplyResponseDataProposalSourceEnum {
  Api = 'api',
  Manual = 'manual',
  Workflow = 'workflow',
  Mcp = 'mcp',
  AiBulk = 'ai_bulk'
}/**
*/
export enum CreateListingProposalApplyResponseDataProposalStatusEnum {
  Open = 'open',
  Failed = 'failed',
  Closed = 'closed',
  Generating = 'generating'
}

export function CreateListingProposalApplyResponseDataProposalFromJSON(json: any): CreateListingProposalApplyResponseDataProposal {
  return CreateListingProposalApplyResponseDataProposalFromJSONTyped(json, false);
}

export function CreateListingProposalApplyResponseDataProposalFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalApplyResponseDataProposal {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': json['items'],
    'id': json['id'],
    'source': json['source'],
    'status': json['status'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'fields': ((json['fields'] as Array<any>).map(CreateListingProposalApplyResponseDataProposalFieldsItemFromJSON)),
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

export function CreateListingProposalApplyResponseDataProposalToJSON(value?: CreateListingProposalApplyResponseDataProposal | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': value.items,
    'id': value.id,
    'source': value.source,
    'status': value.status,
    'label': value.label,
    'fields': ((value.fields as Array<any>).map(CreateListingProposalApplyResponseDataProposalFieldsItemToJSON)),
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

