import { ListWorkflowApprovalsItem, ListWorkflowApprovalsItemFromJSON, ListWorkflowApprovalsItemToJSON } from './ListWorkflowApprovalsItem.ts';
export interface CreateWorkflowApprovalDecideResponse {
	data: ListWorkflowApprovalsItem;
}
export function CreateWorkflowApprovalDecideResponseFromJSON(json: any): CreateWorkflowApprovalDecideResponse {
	return CreateWorkflowApprovalDecideResponseFromJSONTyped(json, false);
}
export function CreateWorkflowApprovalDecideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowApprovalDecideResponse {
	if (json == null) return json;
	return {
		'data': ListWorkflowApprovalsItemFromJSON(json['data']),
	};
}
export function CreateWorkflowApprovalDecideResponseToJSON(value?: CreateWorkflowApprovalDecideResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorkflowApprovalsItemToJSON(value.data),
	};
}
