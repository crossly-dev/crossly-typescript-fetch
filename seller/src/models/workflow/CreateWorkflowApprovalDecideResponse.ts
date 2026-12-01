import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorkflowApprovalsItem,
  ListWorkflowApprovalsItemFromJSON,
  ListWorkflowApprovalsItemFromJSONTyped,
  ListWorkflowApprovalsItemToJSON,
} from './ListWorkflowApprovalsItem.ts';

export interface CreateWorkflowApprovalDecideResponse {
  data: ListWorkflowApprovalsItem;
}

export function CreateWorkflowApprovalDecideResponseFromJSON(json: any): CreateWorkflowApprovalDecideResponse {
  return CreateWorkflowApprovalDecideResponseFromJSONTyped(json, false);
}

export function CreateWorkflowApprovalDecideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowApprovalDecideResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorkflowApprovalsItemFromJSON(json['data']),
  };
}

export function CreateWorkflowApprovalDecideResponseToJSON(value?: CreateWorkflowApprovalDecideResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorkflowApprovalsItemToJSON(value.data),
  };
}

