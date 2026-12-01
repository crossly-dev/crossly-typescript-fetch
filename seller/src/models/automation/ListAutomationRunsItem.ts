export interface ListAutomationRunsItem {
	id: string;
	userId: string;
	ruleId?: string | null;
	chainId?: string | null;
	status: string;
	actionType: string;
	summary: { [key: string]: any; };
	errorMessage?: string | null;
	durationMs?: number | null;
	createdAt: Date;
	/** Set for runs of the converted workflow. */
	workflowRunId?: string | null;
}
export function ListAutomationRunsItemFromJSON(json: any): ListAutomationRunsItem {
	return ListAutomationRunsItemFromJSONTyped(json, false);
}
export function ListAutomationRunsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationRunsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'userId': json['userId'],
		'ruleId': json['ruleId'] ?? undefined,
		'chainId': json['chainId'] ?? undefined,
		'status': json['status'],
		'actionType': json['actionType'],
		'summary': json['summary'],
		'errorMessage': json['errorMessage'] ?? undefined,
		'durationMs': json['durationMs'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
		'workflowRunId': json['workflowRunId'] ?? undefined,
	};
}
export function ListAutomationRunsItemToJSON(value?: ListAutomationRunsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'userId': value.userId,
		'ruleId': value.ruleId,
		'chainId': value.chainId,
		'status': value.status,
		'actionType': value.actionType,
		'summary': value.summary,
		'errorMessage': value.errorMessage,
		'durationMs': value.durationMs,
		'createdAt': (value.createdAt.toISOString()),
		'workflowRunId': value.workflowRunId,
	};
}
