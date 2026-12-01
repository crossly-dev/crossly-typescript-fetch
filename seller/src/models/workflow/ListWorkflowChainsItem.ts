import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowChainResponseSteps,
  GetWorkflowChainResponseStepsFromJSON,
  GetWorkflowChainResponseStepsFromJSONTyped,
  GetWorkflowChainResponseStepsToJSON,
} from './GetWorkflowChainResponseSteps.ts';

export interface ListWorkflowChainsItem {
  id: string;
  userId: string;
  name: string;
  triggerId: string;
  triggerConfig: { [key: string]: any; };
  isActive: boolean;
  createdAt: Date;
  workflowId: string;
  steps: Array<GetWorkflowChainResponseSteps>;
}

export function ListWorkflowChainsItemFromJSON(json: any): ListWorkflowChainsItem {
  return ListWorkflowChainsItemFromJSONTyped(json, false);
}

export function ListWorkflowChainsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowChainsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'userId': json['userId'],
    'name': json['name'],
    'triggerId': json['triggerId'],
    'triggerConfig': json['triggerConfig'],
    'isActive': json['isActive'],
    'createdAt': (new Date(json['createdAt'])),
    'workflowId': json['workflowId'],
    'steps': ((json['steps'] as Array<any>).map(GetWorkflowChainResponseStepsFromJSON)),
  };
}

export function ListWorkflowChainsItemToJSON(value?: ListWorkflowChainsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'userId': value.userId,
    'name': value.name,
    'triggerId': value.triggerId,
    'triggerConfig': value.triggerConfig,
    'isActive': value.isActive,
    'createdAt': (value.createdAt.toISOString()),
    'workflowId': value.workflowId,
    'steps': ((value.steps as Array<any>).map(GetWorkflowChainResponseStepsToJSON)),
  };
}

