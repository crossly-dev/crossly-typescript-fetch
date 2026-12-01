import { exists, mapValues } from '../../runtime.ts';
import {
  WorkflowResponseDataIssues,
  WorkflowResponseDataIssuesFromJSON,
  WorkflowResponseDataIssuesFromJSONTyped,
  WorkflowResponseDataIssuesToJSON,
} from '../common/WorkflowResponseDataIssues.ts';

export interface CreateWorkflowTestResponseData {
  runId: string;
  mode: CreateWorkflowTestResponseDataModeEnum;
  triggerNodeId: string;
  triggerItemSource: CreateWorkflowTestResponseDataTriggerItemSourceEnum;
  issues: Array<WorkflowResponseDataIssues>;
}

export enum CreateWorkflowTestResponseDataModeEnum {
  Test = 'test',
  Dry = 'dry'
}/**
*/
export enum CreateWorkflowTestResponseDataTriggerItemSourceEnum {
  Pinned = 'pinned',
  Empty = 'empty',
  Given = 'given',
  LastRun = 'last_run',
  Sample = 'sample'
}

export function CreateWorkflowTestResponseDataFromJSON(json: any): CreateWorkflowTestResponseData {
  return CreateWorkflowTestResponseDataFromJSONTyped(json, false);
}

export function CreateWorkflowTestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowTestResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'runId': json['runId'],
    'mode': json['mode'],
    'triggerNodeId': json['triggerNodeId'],
    'triggerItemSource': json['triggerItemSource'],
    'issues': ((json['issues'] as Array<any>).map(WorkflowResponseDataIssuesFromJSON)),
  };
}

export function CreateWorkflowTestResponseDataToJSON(value?: CreateWorkflowTestResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'runId': value.runId,
    'mode': value.mode,
    'triggerNodeId': value.triggerNodeId,
    'triggerItemSource': value.triggerItemSource,
    'issues': ((value.issues as Array<any>).map(WorkflowResponseDataIssuesToJSON)),
  };
}

