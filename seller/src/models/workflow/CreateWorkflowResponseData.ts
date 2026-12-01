import { exists, mapValues } from '../../runtime.ts';
import {
  WorkflowResponseDataIssues,
  WorkflowResponseDataIssuesFromJSON,
  WorkflowResponseDataIssuesFromJSONTyped,
  WorkflowResponseDataIssuesToJSON,
} from '../common/WorkflowResponseDataIssues.ts';
import {
  WorkflowResponseDataWorkflow,
  WorkflowResponseDataWorkflowFromJSON,
  WorkflowResponseDataWorkflowFromJSONTyped,
  WorkflowResponseDataWorkflowToJSON,
} from '../common/WorkflowResponseDataWorkflow.ts';

export interface CreateWorkflowResponseData {
  workflow: WorkflowResponseDataWorkflow;
  issues: Array<WorkflowResponseDataIssues>;
  activated: boolean;
}

export function CreateWorkflowResponseDataFromJSON(json: any): CreateWorkflowResponseData {
  return CreateWorkflowResponseDataFromJSONTyped(json, false);
}

export function CreateWorkflowResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'workflow': WorkflowResponseDataWorkflowFromJSON(json['workflow']),
    'issues': ((json['issues'] as Array<any>).map(WorkflowResponseDataIssuesFromJSON)),
    'activated': json['activated'],
  };
}

export function CreateWorkflowResponseDataToJSON(value?: CreateWorkflowResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'workflow': WorkflowResponseDataWorkflowToJSON(value.workflow),
    'issues': ((value.issues as Array<any>).map(WorkflowResponseDataIssuesToJSON)),
    'activated': value.activated,
  };
}

