import { exists } from '../../runtime.ts';
import { ListMarketingCampaignsItemAudience, ListMarketingCampaignsItemAudienceFromJSON, ListMarketingCampaignsItemAudienceToJSON } from './ListMarketingCampaignsItemAudience.ts';
import { ListMarketingCampaignsItemBlocksItem, ListMarketingCampaignsItemBlocksItemFromJSON, ListMarketingCampaignsItemBlocksItemToJSON } from './ListMarketingCampaignsItemBlocksItem.ts';
import { ListMarketingCampaignsItemCounts, ListMarketingCampaignsItemCountsFromJSON, ListMarketingCampaignsItemCountsToJSON } from './ListMarketingCampaignsItemCounts.ts';
export interface ListMarketingCampaignsItem {
	id: string;
	name: string;
	subject: string;
	preheader?: string | null;
	blocks: Array<ListMarketingCampaignsItemBlocksItem>;
	audience?: ListMarketingCampaignsItemAudience | null;
	footerAddress?: string | null;
	credentialId?: string | null;
	status: ListMarketingCampaignsItemStatusEnum;
	scheduledAt?: string | null;
	startedAt?: string | null;
	finishedAt?: string | null;
	error?: string | null;
	counts: ListMarketingCampaignsItemCounts;
	createdAt: string;
	updatedAt: string;
}
export enum ListMarketingCampaignsItemStatusEnum {
	Partial = 'partial',
	Draft = 'draft',
	Sending = 'sending',
	Sent = 'sent',
	Failed = 'failed',
	Scheduled = 'scheduled',
	Canceled = 'canceled'
}
export function ListMarketingCampaignsItemFromJSON(json: any): ListMarketingCampaignsItem {
	return ListMarketingCampaignsItemFromJSONTyped(json, false);
}
export function ListMarketingCampaignsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingCampaignsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'subject': json['subject'],
		'preheader': json['preheader'] ?? undefined,
		'blocks': ((json['blocks'] as Array<any>).map(ListMarketingCampaignsItemBlocksItemFromJSON)),
		'audience': !exists(json, 'audience') ? undefined : ListMarketingCampaignsItemAudienceFromJSON(json['audience']),
		'footerAddress': json['footerAddress'] ?? undefined,
		'credentialId': json['credentialId'] ?? undefined,
		'status': json['status'],
		'scheduledAt': json['scheduledAt'] ?? undefined,
		'startedAt': json['startedAt'] ?? undefined,
		'finishedAt': json['finishedAt'] ?? undefined,
		'error': json['error'] ?? undefined,
		'counts': ListMarketingCampaignsItemCountsFromJSON(json['counts']),
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListMarketingCampaignsItemToJSON(value?: ListMarketingCampaignsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'subject': value.subject,
		'preheader': value.preheader,
		'blocks': ((value.blocks as Array<any>).map(ListMarketingCampaignsItemBlocksItemToJSON)),
		'audience': ListMarketingCampaignsItemAudienceToJSON(value.audience),
		'footerAddress': value.footerAddress,
		'credentialId': value.credentialId,
		'status': value.status,
		'scheduledAt': value.scheduledAt,
		'startedAt': value.startedAt,
		'finishedAt': value.finishedAt,
		'error': value.error,
		'counts': ListMarketingCampaignsItemCountsToJSON(value.counts),
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
