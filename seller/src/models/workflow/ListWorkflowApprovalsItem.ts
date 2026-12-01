import { ListWorkflowApprovalsItemItems, ListWorkflowApprovalsItemItemsFromJSON, ListWorkflowApprovalsItemItemsToJSON } from './ListWorkflowApprovalsItemItems.ts';
export interface ListWorkflowApprovalsItem {
	id: string;
	runId: string;
	workflowId: string;
	workflowName?: string | null;
	nodeId: string;
	title: string;
	body?: string | null;
	items: Array<ListWorkflowApprovalsItemItems>;
	status: ListWorkflowApprovalsItemStatusEnum;
	decidedAt?: string | null;
	decidedVia?: string | null;
	note?: string | null;
	timeoutAt?: string | null;
	createdAt: string;
}
export enum ListWorkflowApprovalsItemStatusEnum {
	Expired = 'expired',
	Pending = 'pending',
	Rejected = 'rejected',
	Approved = 'approved'
}
export function ListWorkflowApprovalsItemFromJSON(json: any): ListWorkflowApprovalsItem {
	return ListWorkflowApprovalsItemFromJSONTyped(json, false);
}
export function ListWorkflowApprovalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowApprovalsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'runId': json['runId'],
		'workflowId': json['workflowId'],
		'workflowName': json['workflowName'] ?? undefined,
		'nodeId': json['nodeId'],
		'title': json['title'],
		'body': json['body'] ?? undefined,
		'items': ((json['items'] as Array<any>).map(ListWorkflowApprovalsItemItemsFromJSON)),
		'status': json['status'],
		'decidedAt': json['decidedAt'] ?? undefined,
		'decidedVia': json['decidedVia'] ?? undefined,
		'note': json['note'] ?? undefined,
		'timeoutAt': json['timeoutAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListWorkflowApprovalsItemToJSON(value?: ListWorkflowApprovalsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'runId': value.runId,
		'workflowId': value.workflowId,
		'workflowName': value.workflowName,
		'nodeId': value.nodeId,
		'title': value.title,
		'body': value.body,
		'items': ((value.items as Array<any>).map(ListWorkflowApprovalsItemItemsToJSON)),
		'status': value.status,
		'decidedAt': value.decidedAt,
		'decidedVia': value.decidedVia,
		'note': value.note,
		'timeoutAt': value.timeoutAt,
		'createdAt': value.createdAt,
	};
}
