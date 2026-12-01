import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowApprovalDecideRequest {
  /**
   * approved (or approve) continues down "approved"; rejected (or reject) down "rejected".
   */
  decision: CreateWorkflowApprovalDecideRequestDecisionEnum;
  /**
   * Optional note, available to later nodes.
   */
  note?: string | null;
}

export enum CreateWorkflowApprovalDecideRequestDecisionEnum {
  Approved = 'approved',
  Rejected = 'rejected',
  Approve = 'approve',
  Reject = 'reject'
}

export function CreateWorkflowApprovalDecideRequestFromJSON(json: any): CreateWorkflowApprovalDecideRequest {
  return CreateWorkflowApprovalDecideRequestFromJSONTyped(json, false);
}

export function CreateWorkflowApprovalDecideRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowApprovalDecideRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decision': json['decision'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateWorkflowApprovalDecideRequestToJSON(value?: CreateWorkflowApprovalDecideRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decision': value.decision,
    'note': value.note,
  };
}

