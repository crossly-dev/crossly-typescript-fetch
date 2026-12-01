import { exists, mapValues } from '../../runtime.ts';
export interface ListWorkflowRunsItem {
  id: string;
  workflowId: string;
  status: ListWorkflowRunsItemStatusEnum;
  mode: ListWorkflowRunsItemModeEnum;
  triggerNodeId: string;
  triggerType: string;
  startedAt: string;
  finishedAt?: string | null;
  error?: string | null;
  /**
   * nodeId → status + item counts per output port, for the canvas overlay.
   */
  nodes: { [key: string]: any; };
  workflowName?: string | null;
  queuedAt: string;
}

export enum ListWorkflowRunsItemStatusEnum {
  Cancelled = 'cancelled',
  Failed = 'failed',
  Queued = 'queued',
  Running = 'running',
  Waiting = 'waiting',
  Succeeded = 'succeeded'
}/**
*/
export enum ListWorkflowRunsItemModeEnum {
  Live = 'live',
  Test = 'test',
  Dry = 'dry'
}

export function ListWorkflowRunsItemFromJSON(json: any): ListWorkflowRunsItem {
  return ListWorkflowRunsItemFromJSONTyped(json, false);
}

export function ListWorkflowRunsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowRunsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'workflowId': json['workflowId'],
    'status': json['status'],
    'mode': json['mode'],
    'triggerNodeId': json['triggerNodeId'],
    'triggerType': json['triggerType'],
    'startedAt': json['startedAt'],
    'finishedAt': !exists(json, 'finishedAt') ? undefined : json['finishedAt'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'nodes': json['nodes'],
    'workflowName': !exists(json, 'workflowName') ? undefined : json['workflowName'],
    'queuedAt': json['queuedAt'],
  };
}

export function ListWorkflowRunsItemToJSON(value?: ListWorkflowRunsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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
    'queuedAt': value.queuedAt,
  };
}

