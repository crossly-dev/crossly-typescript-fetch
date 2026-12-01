import { ListWorldExperienceModerationReportsItemContext, ListWorldExperienceModerationReportsItemContextFromJSON, ListWorldExperienceModerationReportsItemContextToJSON } from './ListWorldExperienceModerationReportsItemContext.ts';
export interface ListWorldExperienceModerationReportsItem {
	id: string;
	experienceId: string;
	experienceName?: string | null;
	serverId?: string | null;
	placeId?: string | null;
	versionNumber?: number | null;
	targetKind: string;
	targetSub?: string | null;
	targetInstanceId?: number | null;
	chatLineId?: string | null;
	reason: string;
	detail: string;
	source: string;
	severe: boolean;
	status: string;
	context: ListWorldExperienceModerationReportsItemContext;
	resolution?: { [key: string]: any; } | null;
	createdAt: string;
	actionedAt?: string | null;
}
export function ListWorldExperienceModerationReportsItemFromJSON(json: any): ListWorldExperienceModerationReportsItem {
	return ListWorldExperienceModerationReportsItemFromJSONTyped(json, false);
}
export function ListWorldExperienceModerationReportsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceModerationReportsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'experienceId': json['experienceId'],
		'experienceName': json['experienceName'] ?? undefined,
		'serverId': json['serverId'] ?? undefined,
		'placeId': json['placeId'] ?? undefined,
		'versionNumber': json['versionNumber'] ?? undefined,
		'targetKind': json['targetKind'],
		'targetSub': json['targetSub'] ?? undefined,
		'targetInstanceId': json['targetInstanceId'] ?? undefined,
		'chatLineId': json['chatLineId'] ?? undefined,
		'reason': json['reason'],
		'detail': json['detail'],
		'source': json['source'],
		'severe': json['severe'],
		'status': json['status'],
		'context': ListWorldExperienceModerationReportsItemContextFromJSON(json['context']),
		'resolution': json['resolution'] ?? undefined,
		'createdAt': json['createdAt'],
		'actionedAt': json['actionedAt'] ?? undefined,
	};
}
export function ListWorldExperienceModerationReportsItemToJSON(value?: ListWorldExperienceModerationReportsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'experienceId': value.experienceId,
		'experienceName': value.experienceName,
		'serverId': value.serverId,
		'placeId': value.placeId,
		'versionNumber': value.versionNumber,
		'targetKind': value.targetKind,
		'targetSub': value.targetSub,
		'targetInstanceId': value.targetInstanceId,
		'chatLineId': value.chatLineId,
		'reason': value.reason,
		'detail': value.detail,
		'source': value.source,
		'severe': value.severe,
		'status': value.status,
		'context': ListWorldExperienceModerationReportsItemContextToJSON(value.context),
		'resolution': value.resolution,
		'createdAt': value.createdAt,
		'actionedAt': value.actionedAt,
	};
}
