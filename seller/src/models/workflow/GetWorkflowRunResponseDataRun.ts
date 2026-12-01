import { ListWorkflowApprovalsItemItems, ListWorkflowApprovalsItemItemsFromJSON, ListWorkflowApprovalsItemItemsToJSON } from './ListWorkflowApprovalsItemItems.ts';
export interface GetWorkflowRunResponseDataRun {
	id: string;
	workflowId: string;
	status: GetWorkflowRunResponseDataRunStatusEnum;
	mode: GetWorkflowRunResponseDataRunModeEnum;
	triggerNodeId: string;
	triggerType: string;
	startedAt: string;
	finishedAt?: string | null;
	error?: string | null;
	/** nodeId → status + item counts per output port, for the canvas overlay. */
	nodes: { [key: string]: any; };
	workflowName?: string | null;
	workflowVersion: number;
	queuedAt: string;
	resumeAt?: string | null;
	errorNodeId?: string | null;
	stopAfterNodeId?: string | null;
	parentRunId?: string | null;
	retryOfRunId?: string | null;
	triggerItems: Array<ListWorkflowApprovalsItemItems>;
}
export enum GetWorkflowRunResponseDataRunStatusEnum {
	Cancelled = 'cancelled',
	Failed = 'failed',
	Queued = 'queued',
	Running = 'running',
	Waiting = 'waiting',
	Succeeded = 'succeeded'
}/**
*/
export enum GetWorkflowRunResponseDataRunModeEnum {
	Live = 'live',
	Test = 'test',
	Dry = 'dry'
}
export function GetWorkflowRunResponseDataRunFromJSON(json: any): GetWorkflowRunResponseDataRun {
	return GetWorkflowRunResponseDataRunFromJSONTyped(json, false);
}
export function GetWorkflowRunResponseDataRunFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowRunResponseDataRun {
	if (json == null) return json;
	return {
		'id': json['id'],
		'workflowId': json['workflowId'],
		'status': json['status'],
		'mode': json['mode'],
		'triggerNodeId': json['triggerNodeId'],
		'triggerType': json['triggerType'],
		'startedAt': json['startedAt'],
		'finishedAt': json['finishedAt'] ?? undefined,
		'error': json['error'] ?? undefined,
		'nodes': json['nodes'],
		'workflowName': json['workflowName'] ?? undefined,
		'workflowVersion': json['workflowVersion'],
		'queuedAt': json['queuedAt'],
		'resumeAt': json['resumeAt'] ?? undefined,
		'errorNodeId': json['errorNodeId'] ?? undefined,
		'stopAfterNodeId': json['stopAfterNodeId'] ?? undefined,
		'parentRunId': json['parentRunId'] ?? undefined,
		'retryOfRunId': json['retryOfRunId'] ?? undefined,
		'triggerItems': ((json['triggerItems'] as Array<any>).map(ListWorkflowApprovalsItemItemsFromJSON)),
	};
}
export function GetWorkflowRunResponseDataRunToJSON(value?: GetWorkflowRunResponseDataRun | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'workflowId': value.workflowId,
		'status': value.status,
		'mode': value.mode,
		'triggerNodeId': value.triggerNodeId,
		'triggerType': value.triggerType,
		'startedAt': value.startedAt,
		'finishedAt': value.finishedAt,
		'error': value.error,
		'nodes': value.nodes,
		'workflowName': value.workflowName,
		'workflowVersion': value.workflowVersion,
		'queuedAt': value.queuedAt,
		'resumeAt': value.resumeAt,
		'errorNodeId': value.errorNodeId,
		'stopAfterNodeId': value.stopAfterNodeId,
		'parentRunId': value.parentRunId,
		'retryOfRunId': value.retryOfRunId,
		'triggerItems': ((value.triggerItems as Array<any>).map(ListWorkflowApprovalsItemItemsToJSON)),
	};
}
