/** The latest appeal of this target, if any; a new one is allowed only when none is open. */
export interface GetWorldExperienceModerationAppealResponseDataTargetsAppeal {
	id: string;
	kind: GetWorldExperienceModerationAppealResponseDataTargetsAppealKindEnum;
	actionId?: string | null;
	experienceId?: string | null;
	targetRef?: string | null;
	status: string;
	statement: string;
	evidence: Array<string>;
	decisionNote?: string | null;
	createdAt: string;
	decidedAt?: string | null;
}
export enum GetWorldExperienceModerationAppealResponseDataTargetsAppealKindEnum {
	Action = 'action',
	Version = 'version',
	Game = 'game',
	Asset = 'asset'
}
export function GetWorldExperienceModerationAppealResponseDataTargetsAppealFromJSON(json: any): GetWorldExperienceModerationAppealResponseDataTargetsAppeal {
	return GetWorldExperienceModerationAppealResponseDataTargetsAppealFromJSONTyped(json, false);
}
export function GetWorldExperienceModerationAppealResponseDataTargetsAppealFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationAppealResponseDataTargetsAppeal {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'actionId': json['actionId'] ?? undefined,
		'experienceId': json['experienceId'] ?? undefined,
		'targetRef': json['targetRef'] ?? undefined,
		'status': json['status'],
		'statement': json['statement'],
		'evidence': json['evidence'],
		'decisionNote': json['decisionNote'] ?? undefined,
		'createdAt': json['createdAt'],
		'decidedAt': json['decidedAt'] ?? undefined,
	};
}
export function GetWorldExperienceModerationAppealResponseDataTargetsAppealToJSON(value?: GetWorldExperienceModerationAppealResponseDataTargetsAppeal | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'actionId': value.actionId,
		'experienceId': value.experienceId,
		'targetRef': value.targetRef,
		'status': value.status,
		'statement': value.statement,
		'evidence': value.evidence,
		'decisionNote': value.decisionNote,
		'createdAt': value.createdAt,
		'decidedAt': value.decidedAt,
	};
}
