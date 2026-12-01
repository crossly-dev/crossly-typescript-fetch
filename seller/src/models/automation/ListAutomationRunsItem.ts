import { exists, mapValues } from '../../runtime.ts';
export interface ListAutomationRunsItem {
  id: string;
  userId: string;
  ruleId?: string | null;
  chainId?: string | null;
  status: string;
  actionType: string;
  summary: { [key: string]: any; };
  errorMessage?: string | null;
  durationMs?: number | null;
  createdAt: Date;
  /**
   * Set for runs of the converted workflow.
   */
  workflowRunId?: string | null;
}

export function ListAutomationRunsItemFromJSON(json: any): ListAutomationRunsItem {
  return ListAutomationRunsItemFromJSONTyped(json, false);
}

export function ListAutomationRunsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationRunsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'userId': json['userId'],
    'ruleId': !exists(json, 'ruleId') ? undefined : json['ruleId'],
    'chainId': !exists(json, 'chainId') ? undefined : json['chainId'],
    'status': json['status'],
    'actionType': json['actionType'],
    'summary': json['summary'],
    'errorMessage': !exists(json, 'errorMessage') ? undefined : json['errorMessage'],
    'durationMs': !exists(json, 'durationMs') ? undefined : json['durationMs'],
    'createdAt': (new Date(json['createdAt'])),
    'workflowRunId': !exists(json, 'workflowRunId') ? undefined : json['workflowRunId'],
  };
}

export function ListAutomationRunsItemToJSON(value?: ListAutomationRunsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'userId': value.userId,
    'ruleId': value.ruleId,
    'chainId': value.chainId,
    'status': value.status,
    'actionType': value.actionType,
    'summary': value.summary,
    'errorMessage': value.errorMessage,
    'durationMs': value.durationMs,
    'createdAt': (value.createdAt.toISOString()),
    'workflowRunId': value.workflowRunId,
  };
}

