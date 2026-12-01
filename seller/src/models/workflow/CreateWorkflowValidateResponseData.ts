import { WorkflowResponseDataIssues, WorkflowResponseDataIssuesFromJSON, WorkflowResponseDataIssuesToJSON } from '../common/WorkflowResponseDataIssues.ts';
export interface CreateWorkflowValidateResponseData {
	issues: Array<WorkflowResponseDataIssues>;
	blocking: boolean;
}
export function CreateWorkflowValidateResponseDataFromJSON(json: any): CreateWorkflowValidateResponseData {
	return CreateWorkflowValidateResponseDataFromJSONTyped(json, false);
}
export function CreateWorkflowValidateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowValidateResponseData {
	if (json == null) return json;
	return {
		'issues': ((json['issues'] as Array<any>).map(WorkflowResponseDataIssuesFromJSON)),
		'blocking': json['blocking'],
	};
}
export function CreateWorkflowValidateResponseDataToJSON(value?: CreateWorkflowValidateResponseData | null): any {
	if (value == null) return value;
	return {
		'issues': ((value.issues as Array<any>).map(WorkflowResponseDataIssuesToJSON)),
		'blocking': value.blocking,
	};
}
