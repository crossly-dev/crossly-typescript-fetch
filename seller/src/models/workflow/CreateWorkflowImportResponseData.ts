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

export interface CreateWorkflowImportResponseData {
  workflow: WorkflowResponseDataWorkflow;
  issues: Array<WorkflowResponseDataIssues>;
  /**
   * `nodeId.paramKey` paths that were cleared and need refilling.
   */
  stripped: Array<string>;
}

export function CreateWorkflowImportResponseDataFromJSON(json: any): CreateWorkflowImportResponseData {
  return CreateWorkflowImportResponseDataFromJSONTyped(json, false);
}

export function CreateWorkflowImportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowImportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'workflow': WorkflowResponseDataWorkflowFromJSON(json['workflow']),
    'issues': ((json['issues'] as Array<any>).map(WorkflowResponseDataIssuesFromJSON)),
    'stripped': json['stripped'],
  };
}

export function CreateWorkflowImportResponseDataToJSON(value?: CreateWorkflowImportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'workflow': WorkflowResponseDataWorkflowToJSON(value.workflow),
    'issues': ((value.issues as Array<any>).map(WorkflowResponseDataIssuesToJSON)),
    'stripped': value.stripped,
  };
}

