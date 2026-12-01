import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorkflowApprovalsItemItems,
  ListWorkflowApprovalsItemItemsFromJSON,
  ListWorkflowApprovalsItemItemsFromJSONTyped,
  ListWorkflowApprovalsItemItemsToJSON,
} from './ListWorkflowApprovalsItemItems.ts';

export interface ListWorkflowApprovalsItem {
  id: string;
  runId: string;
  workflowId: string;
  workflowName?: string | null;
  nodeId: string;
  title: string;
  body?: string | null;
  items: Array<ListWorkflowApprovalsItemItems>;
  status: ListWorkflowApprovalsItemStatusEnum;
  decidedAt?: string | null;
  decidedVia?: string | null;
  note?: string | null;
  timeoutAt?: string | null;
  createdAt: string;
}

export enum ListWorkflowApprovalsItemStatusEnum {
  Expired = 'expired',
  Pending = 'pending',
  Rejected = 'rejected',
  Approved = 'approved'
}

export function ListWorkflowApprovalsItemFromJSON(json: any): ListWorkflowApprovalsItem {
  return ListWorkflowApprovalsItemFromJSONTyped(json, false);
}

export function ListWorkflowApprovalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowApprovalsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'runId': json['runId'],
    'workflowId': json['workflowId'],
    'workflowName': !exists(json, 'workflowName') ? undefined : json['workflowName'],
    'nodeId': json['nodeId'],
    'title': json['title'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'items': ((json['items'] as Array<any>).map(ListWorkflowApprovalsItemItemsFromJSON)),
    'status': json['status'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
    'decidedVia': !exists(json, 'decidedVia') ? undefined : json['decidedVia'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'timeoutAt': !exists(json, 'timeoutAt') ? undefined : json['timeoutAt'],
    'createdAt': json['createdAt'],
  };
}

export function ListWorkflowApprovalsItemToJSON(value?: ListWorkflowApprovalsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'runId': value.runId,
    'workflowId': value.workflowId,
    'workflowName': value.workflowName,
    'nodeId': value.nodeId,
    'title': value.title,
    'body': value.body,
    'items': ((value.items as Array<any>).map(ListWorkflowApprovalsItemItemsToJSON)),
    'status': value.status,
    'decidedAt': value.decidedAt,
    'decidedVia': value.decidedVia,
    'note': value.note,
    'timeoutAt': value.timeoutAt,
    'createdAt': value.createdAt,
  };
}

