export interface GetWorldExperienceModerationResponseDataActions {
	id: string;
	action: string;
	scope: string;
	targetUserId?: string | null;
	targetSub?: string | null;
	experienceId?: string | null;
	reason: string;
	displayReason?: string | null;
	rule?: string | null;
	issuerKind: string;
	reportId?: string | null;
	applyToAlts: boolean;
	carriedTo: number;
	expiresAt?: string | null;
	liftedAt?: string | null;
	createdAt: string;
}
export function GetWorldExperienceModerationResponseDataActionsFromJSON(json: any): GetWorldExperienceModerationResponseDataActions {
	return GetWorldExperienceModerationResponseDataActionsFromJSONTyped(json, false);
}
export function GetWorldExperienceModerationResponseDataActionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationResponseDataActions {
	if (json == null) return json;
	return {
		'id': json['id'],
		'action': json['action'],
		'scope': json['scope'],
		'targetUserId': json['targetUserId'] ?? undefined,
		'targetSub': json['targetSub'] ?? undefined,
		'experienceId': json['experienceId'] ?? undefined,
		'reason': json['reason'],
		'displayReason': json['displayReason'] ?? undefined,
		'rule': json['rule'] ?? undefined,
		'issuerKind': json['issuerKind'],
		'reportId': json['reportId'] ?? undefined,
		'applyToAlts': json['applyToAlts'],
		'carriedTo': json['carriedTo'],
		'expiresAt': json['expiresAt'] ?? undefined,
		'liftedAt': json['liftedAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetWorldExperienceModerationResponseDataActionsToJSON(value?: GetWorldExperienceModerationResponseDataActions | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'action': value.action,
		'scope': value.scope,
		'targetUserId': value.targetUserId,
		'targetSub': value.targetSub,
		'experienceId': value.experienceId,
		'reason': value.reason,
		'displayReason': value.displayReason,
		'rule': value.rule,
		'issuerKind': value.issuerKind,
		'reportId': value.reportId,
		'applyToAlts': value.applyToAlts,
		'carriedTo': value.carriedTo,
		'expiresAt': value.expiresAt,
		'liftedAt': value.liftedAt,
		'createdAt': value.createdAt,
	};
}
