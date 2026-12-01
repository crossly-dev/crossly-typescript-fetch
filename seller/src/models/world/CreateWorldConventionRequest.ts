export interface CreateWorldConventionRequest {
	sceneId: string;
	title: string;
	startsAt: any | null;
	endsAt: any | null;
	entryModel: CreateWorldConventionRequestEntryModelEnum;
	categorySlug?: string | null;
	entryFeeCents?: number | null;
	revenueShareBps?: number | null;
	tableCount?: number;
}
export enum CreateWorldConventionRequestEntryModelEnum {
	Free = 'free',
	Fee = 'fee',
	Invite = 'invite',
	RevenueShare = 'revenue_share'
}
export function CreateWorldConventionRequestFromJSON(json: any): CreateWorldConventionRequest {
	return CreateWorldConventionRequestFromJSONTyped(json, false);
}
export function CreateWorldConventionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionRequest {
	if (json == null) return json;
	return {
		'sceneId': json['sceneId'],
		'title': json['title'],
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'],
		'entryModel': json['entryModel'],
		'categorySlug': json['categorySlug'] ?? undefined,
		'entryFeeCents': json['entryFeeCents'] ?? undefined,
		'revenueShareBps': json['revenueShareBps'] ?? undefined,
		'tableCount': json['tableCount'] ?? undefined,
	};
}
export function CreateWorldConventionRequestToJSON(value?: CreateWorldConventionRequest | null): any {
	if (value == null) return value;
	return {
		'sceneId': value.sceneId,
		'title': value.title,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'entryModel': value.entryModel,
		'categorySlug': value.categorySlug,
		'entryFeeCents': value.entryFeeCents,
		'revenueShareBps': value.revenueShareBps,
		'tableCount': value.tableCount,
	};
}
