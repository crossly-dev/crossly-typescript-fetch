import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowRunNodeItemError,
  GetWorkflowRunNodeItemErrorFromJSON,
  GetWorkflowRunNodeItemErrorFromJSONTyped,
  GetWorkflowRunNodeItemErrorToJSON,
} from './GetWorkflowRunNodeItemError.ts';
import {
  ListWorkflowApprovalsItemItems,
  ListWorkflowApprovalsItemItemsFromJSON,
  ListWorkflowApprovalsItemItemsFromJSONTyped,
  ListWorkflowApprovalsItemItemsToJSON,
} from './ListWorkflowApprovalsItemItems.ts';

export interface GetWorkflowRunNodeItem {
  status: GetWorkflowRunNodeItemStatusEnum;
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
  input?: Array<ListWorkflowApprovalsItemItems> | null;
  output?: { [key: string]: any; } | null;
  pruned: boolean;
}

export enum GetWorkflowRunNodeItemStatusEnum {
  Skipped = 'skipped',
  Failed = 'failed',
  Pinned = 'pinned',
  Running = 'running',
  Waiting = 'waiting',
  Succeeded = 'succeeded',
  Dry = 'dry'
}

export function GetWorkflowRunNodeItemFromJSON(json: any): GetWorkflowRunNodeItem {
  return GetWorkflowRunNodeItemFromJSONTyped(json, false);
}

export function GetWorkflowRunNodeItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowRunNodeItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'error': !exists(json, 'error') ? undefined : GetWorkflowRunNodeItemErrorFromJSON(json['error']),
    'startedAt': json['startedAt'],
    'finishedAt': !exists(json, 'finishedAt') ? undefined : json['finishedAt'],
    'nodeId': json['nodeId'],
    'attempt': json['attempt'],
    'truncated': !exists(json, 'truncated') ? undefined : json['truncated'],
    'id': json['id'],
    'seq': json['seq'],
    'nodeType': json['nodeType'],
    'inputCount': json['inputCount'],
    'outputCounts': json['outputCounts'],
    'durationMs': !exists(json, 'durationMs') ? undefined : json['durationMs'],
    'input': !exists(json, 'input') ? undefined : (json['input'] === null ? null : (json['input'] as Array<any>).map(ListWorkflowApprovalsItemItemsFromJSON)),
    'output': !exists(json, 'output') ? undefined : json['output'],
    'pruned': json['pruned'],
  };
}

export function GetWorkflowRunNodeItemToJSON(value?: GetWorkflowRunNodeItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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
    'input': value.input === undefined ? undefined : (value.input === null ? null : (value.input as Array<any>).map(ListWorkflowApprovalsItemItemsToJSON)),
    'output': value.output,
    'pruned': value.pruned,
  };
}

