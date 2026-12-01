export interface WorkflowResponseDataIssues {
	level: WorkflowResponseDataIssuesLevelEnum;
	code: string;
	message: string;
	nodeId?: string | null;
	edgeId?: string | null;
	paramKey?: string | null;
}
export enum WorkflowResponseDataIssuesLevelEnum {
	Warning = 'warning',
	Error = 'error'
}
export function WorkflowResponseDataIssuesFromJSON(json: any): WorkflowResponseDataIssues {
	return WorkflowResponseDataIssuesFromJSONTyped(json, false);
}
export function WorkflowResponseDataIssuesFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorkflowResponseDataIssues {
	if (json == null) return json;
	return {
		'level': json['level'],
		'code': json['code'],
		'message': json['message'],
		'nodeId': json['nodeId'] ?? undefined,
		'edgeId': json['edgeId'] ?? undefined,
		'paramKey': json['paramKey'] ?? undefined,
	};
}
export function WorkflowResponseDataIssuesToJSON(value?: WorkflowResponseDataIssues | null): any {
	if (value == null) return value;
	return {
		'level': value.level,
		'code': value.code,
		'message': value.message,
		'nodeId': value.nodeId,
		'edgeId': value.edgeId,
		'paramKey': value.paramKey,
	};
}
