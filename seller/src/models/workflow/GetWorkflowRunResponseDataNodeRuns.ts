import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowRunNodeItemError,
  GetWorkflowRunNodeItemErrorFromJSON,
  GetWorkflowRunNodeItemErrorFromJSONTyped,
  GetWorkflowRunNodeItemErrorToJSON,
} from './GetWorkflowRunNodeItemError.ts';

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
  };
}

export function GetWorkflowRunResponseDataNodeRunsToJSON(value?: GetWorkflowRunResponseDataNodeRuns | null): any {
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
  };
}

