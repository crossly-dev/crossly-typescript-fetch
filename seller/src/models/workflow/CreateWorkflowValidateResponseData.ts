import { exists, mapValues } from '../../runtime.ts';
import {
  WorkflowResponseDataIssues,
  WorkflowResponseDataIssuesFromJSON,
  WorkflowResponseDataIssuesFromJSONTyped,
  WorkflowResponseDataIssuesToJSON,
} from '../common/WorkflowResponseDataIssues.ts';

export interface CreateWorkflowValidateResponseData {
  issues: Array<WorkflowResponseDataIssues>;
  blocking: boolean;
}

export function CreateWorkflowValidateResponseDataFromJSON(json: any): CreateWorkflowValidateResponseData {
  return CreateWorkflowValidateResponseDataFromJSONTyped(json, false);
}

export function CreateWorkflowValidateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowValidateResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'issues': ((json['issues'] as Array<any>).map(WorkflowResponseDataIssuesFromJSON)),
    'blocking': json['blocking'],
  };
}

export function CreateWorkflowValidateResponseDataToJSON(value?: CreateWorkflowValidateResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'issues': ((value.issues as Array<any>).map(WorkflowResponseDataIssuesToJSON)),
    'blocking': value.blocking,
  };
}

