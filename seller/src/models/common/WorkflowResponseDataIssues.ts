import { exists, mapValues } from '../../runtime.ts';
export interface WorkflowResponseDataIssues {
  level: WorkflowResponseDataIssuesLevelEnum;
  code: string;
  message: string;
  nodeId?: string | null;
  edgeId?: string | null;
  paramKey?: string | null;
}

export enum WorkflowResponseDataIssuesLevelEnum {
  Warning = 'warning',
  Error = 'error'
}

export function WorkflowResponseDataIssuesFromJSON(json: any): WorkflowResponseDataIssues {
  return WorkflowResponseDataIssuesFromJSONTyped(json, false);
}

export function WorkflowResponseDataIssuesFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorkflowResponseDataIssues {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'level': json['level'],
    'code': json['code'],
    'message': json['message'],
    'nodeId': !exists(json, 'nodeId') ? undefined : json['nodeId'],
    'edgeId': !exists(json, 'edgeId') ? undefined : json['edgeId'],
    'paramKey': !exists(json, 'paramKey') ? undefined : json['paramKey'],
  };
}

export function WorkflowResponseDataIssuesToJSON(value?: WorkflowResponseDataIssues | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'level': value.level,
    'code': value.code,
    'message': value.message,
    'nodeId': value.nodeId,
    'edgeId': value.edgeId,
    'paramKey': value.paramKey,
  };
}

