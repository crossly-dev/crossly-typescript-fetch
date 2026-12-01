import { KindId, KindIdFromJSON, KindIdToJSON } from '../common/KindId.ts';
import { ListListingProposalsItemFieldsItem, ListListingProposalsItemFieldsItemFromJSON, ListListingProposalsItemFieldsItemToJSON } from './ListListingProposalsItemFieldsItem.ts';
import { ListingProposalResponseDataCounts, ListingProposalResponseDataCountsFromJSON, ListingProposalResponseDataCountsToJSON } from '../common/ListingProposalResponseDataCounts.ts';
export interface ListListingProposalsItem {
	id: string;
	source: ListListingProposalsItemSourceEnum;
	status: ListListingProposalsItemStatusEnum;
	label?: string | null;
	/** AI improve's fields (empty for a staged proposal). */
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'source': json['source'],
		'status': json['status'],
		'label': json['label'] ?? undefined,
		'fields': ((json['fields'] as Array<any>).map(ListListingProposalsItemFieldsItemFromJSON)),
		'instructions': json['instructions'] ?? undefined,
		'error': json['error'] ?? undefined,
		'listingCount': json['listingCount'],
		'counts': ListingProposalResponseDataCountsFromJSON(json['counts']),
		'createdBy': KindIdFromJSON(json['createdBy']),
		'workflowId': json['workflowId'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListListingProposalsItemToJSON(value?: ListListingProposalsItem | null): any {
	if (value == null) return value;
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
