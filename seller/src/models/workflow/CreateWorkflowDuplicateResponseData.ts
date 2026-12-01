import { WorkflowResponseDataWorkflow, WorkflowResponseDataWorkflowFromJSON, WorkflowResponseDataWorkflowToJSON } from '../common/WorkflowResponseDataWorkflow.ts';
export interface CreateWorkflowDuplicateResponseData {
	workflow: WorkflowResponseDataWorkflow;
}
export function CreateWorkflowDuplicateResponseDataFromJSON(json: any): CreateWorkflowDuplicateResponseData {
	return CreateWorkflowDuplicateResponseDataFromJSONTyped(json, false);
}
export function CreateWorkflowDuplicateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDuplicateResponseData {
	if (json == null) return json;
	return {
		'workflow': WorkflowResponseDataWorkflowFromJSON(json['workflow']),
	};
}
export function CreateWorkflowDuplicateResponseDataToJSON(value?: CreateWorkflowDuplicateResponseData | null): any {
	if (value == null) return value;
	return {
		'workflow': WorkflowResponseDataWorkflowToJSON(value.workflow),
	};
}
