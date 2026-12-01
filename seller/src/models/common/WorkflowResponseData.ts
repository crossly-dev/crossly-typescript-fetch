import { WorkflowResponseDataIssues, WorkflowResponseDataIssuesFromJSON, WorkflowResponseDataIssuesToJSON } from './WorkflowResponseDataIssues.ts';
import { WorkflowResponseDataWorkflow, WorkflowResponseDataWorkflowFromJSON, WorkflowResponseDataWorkflowToJSON } from './WorkflowResponseDataWorkflow.ts';
export interface WorkflowResponseData {
	workflow: WorkflowResponseDataWorkflow;
	issues: Array<WorkflowResponseDataIssues>;
}
export function WorkflowResponseDataFromJSON(json: any): WorkflowResponseData {
	return WorkflowResponseDataFromJSONTyped(json, false);
}
export function WorkflowResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorkflowResponseData {
	if (json == null) return json;
	return {
		'workflow': WorkflowResponseDataWorkflowFromJSON(json['workflow']),
		'issues': ((json['issues'] as Array<any>).map(WorkflowResponseDataIssuesFromJSON)),
	};
}
export function WorkflowResponseDataToJSON(value?: WorkflowResponseData | null): any {
	if (value == null) return value;
	return {
		'workflow': WorkflowResponseDataWorkflowToJSON(value.workflow),
		'issues': ((value.issues as Array<any>).map(WorkflowResponseDataIssuesToJSON)),
	};
}
