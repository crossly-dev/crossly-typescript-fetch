export interface ListMarketingCampaignSendsItem {
	id: string;
	email: string;
	name?: string | null;
	status: ListMarketingCampaignSendsItemStatusEnum;
	skipReason?: string | null;
	error?: string | null;
	sentAt?: string | null;
	openedAt?: string | null;
	clickedAt?: string | null;
	discountCode?: string | null;
	createdAt: string;
}
export enum ListMarketingCampaignSendsItemStatusEnum {
	Skipped = 'skipped',
	Sent = 'sent',
	Failed = 'failed',
	Queued = 'queued'
}
export function ListMarketingCampaignSendsItemFromJSON(json: any): ListMarketingCampaignSendsItem {
	return ListMarketingCampaignSendsItemFromJSONTyped(json, false);
}
export function ListMarketingCampaignSendsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingCampaignSendsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'email': json['email'],
		'name': json['name'] ?? undefined,
		'status': json['status'],
		'skipReason': json['skipReason'] ?? undefined,
		'error': json['error'] ?? undefined,
		'sentAt': json['sentAt'] ?? undefined,
		'openedAt': json['openedAt'] ?? undefined,
		'clickedAt': json['clickedAt'] ?? undefined,
		'discountCode': json['discountCode'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListMarketingCampaignSendsItemToJSON(value?: ListMarketingCampaignSendsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'email': value.email,
		'name': value.name,
		'status': value.status,
		'skipReason': value.skipReason,
		'error': value.error,
		'sentAt': value.sentAt,
		'openedAt': value.openedAt,
		'clickedAt': value.clickedAt,
		'discountCode': value.discountCode,
		'createdAt': value.createdAt,
	};
}
