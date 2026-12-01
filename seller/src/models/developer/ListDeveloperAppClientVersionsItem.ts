export interface ListDeveloperAppClientVersionsItem {
	id: string;
	appId: string;
	clientVersion: string;
	previousVersion?: string | null;
	buildUrl?: string | null;
	releaseNotes: string;
	status: ListDeveloperAppClientVersionsItemStatusEnum;
	rule?: string | null;
	ruleText?: string | null;
	runId?: string | null;
	checks?: { [key: string]: any; } | null;
	decidedAt?: string | null;
	decisionNotes?: string | null;
	createdAt: string;
	updatedAt: string;
}
export enum ListDeveloperAppClientVersionsItemStatusEnum {
	Superseded = 'superseded',
	Failed = 'failed',
	Running = 'running',
	Rejected = 'rejected',
	Approved = 'approved',
	AwaitingRun = 'awaiting_run',
	Carried = 'carried',
	OpsReview = 'ops_review'
}
export function ListDeveloperAppClientVersionsItemFromJSON(json: any): ListDeveloperAppClientVersionsItem {
	return ListDeveloperAppClientVersionsItemFromJSONTyped(json, false);
}
export function ListDeveloperAppClientVersionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDeveloperAppClientVersionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'appId': json['appId'],
		'clientVersion': json['clientVersion'],
		'previousVersion': json['previousVersion'] ?? undefined,
		'buildUrl': json['buildUrl'] ?? undefined,
		'releaseNotes': json['releaseNotes'],
		'status': json['status'],
		'rule': json['rule'] ?? undefined,
		'ruleText': json['ruleText'] ?? undefined,
		'runId': json['runId'] ?? undefined,
		'checks': json['checks'] ?? undefined,
		'decidedAt': json['decidedAt'] ?? undefined,
		'decisionNotes': json['decisionNotes'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListDeveloperAppClientVersionsItemToJSON(value?: ListDeveloperAppClientVersionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'appId': value.appId,
		'clientVersion': value.clientVersion,
		'previousVersion': value.previousVersion,
		'buildUrl': value.buildUrl,
		'releaseNotes': value.releaseNotes,
		'status': value.status,
		'rule': value.rule,
		'ruleText': value.ruleText,
		'runId': value.runId,
		'checks': value.checks,
		'decidedAt': value.decidedAt,
		'decisionNotes': value.decisionNotes,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
