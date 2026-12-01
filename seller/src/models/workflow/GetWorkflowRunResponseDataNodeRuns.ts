import { exists } from '../../runtime.ts';
import { GetWorkflowRunNodeItemError, GetWorkflowRunNodeItemErrorFromJSON, GetWorkflowRunNodeItemErrorToJSON } from './GetWorkflowRunNodeItemError.ts';
export interface GetWorkflowRunResponseDataNodeRuns {
	status: GetWorkflowRunResponseDataNodeRunsStatusEnum;
	error?: GetWorkflowRunNodeItemError | null;
	startedAt: string;
	finishedAt?: string | null;
	nodeId: string;
	attempt: number;
	truncated?: boolean | null;
	id: string;
	seq: number;
	nodeType: string;
	inputCount: number;
	outputCounts: { [key: string]: any; };
	durationMs?: number | null;
}
export enum GetWorkflowRunResponseDataNodeRunsStatusEnum {
	Skipped = 'skipped',
	Failed = 'failed',
	Pinned = 'pinned',
	Running = 'running',
	Waiting = 'waiting',
	Succeeded = 'succeeded',
	Dry = 'dry'
}
export function GetWorkflowRunResponseDataNodeRunsFromJSON(json: any): GetWorkflowRunResponseDataNodeRuns {
	return GetWorkflowRunResponseDataNodeRunsFromJSONTyped(json, false);
}
export function GetWorkflowRunResponseDataNodeRunsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowRunResponseDataNodeRuns {
	if (json == null) return json;
	return {
		'status': json['status'],
		'error': !exists(json, 'error') ? undefined : GetWorkflowRunNodeItemErrorFromJSON(json['error']),
		'startedAt': json['startedAt'],
		'finishedAt': json['finishedAt'] ?? undefined,
		'nodeId': json['nodeId'],
		'attempt': json['attempt'],
		'truncated': json['truncated'] ?? undefined,
		'id': json['id'],
		'seq': json['seq'],
		'nodeType': json['nodeType'],
		'inputCount': json['inputCount'],
		'outputCounts': json['outputCounts'],
		'durationMs': json['durationMs'] ?? undefined,
	};
}
export function GetWorkflowRunResponseDataNodeRunsToJSON(value?: GetWorkflowRunResponseDataNodeRuns | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'error': GetWorkflowRunNodeItemErrorToJSON(value.error),
		'startedAt': value.startedAt,
		'finishedAt': value.finishedAt,
		'nodeId': value.nodeId,
		'attempt': value.attempt,
		'truncated': value.truncated,
		'id': value.id,
		'seq': value.seq,
		'nodeType': value.nodeType,
		'inputCount': value.inputCount,
		'outputCounts': value.outputCounts,
		'durationMs': value.durationMs,
	};
}
