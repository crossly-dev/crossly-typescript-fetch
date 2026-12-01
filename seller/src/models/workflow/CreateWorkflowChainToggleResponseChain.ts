import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowChainToggleResponseChain {
  id: string;
  userId: string;
  name: string;
  triggerId: string;
  triggerConfig: { [key: string]: any; };
  isActive: boolean;
  createdAt: Date;
  workflowId: string;
}

export function CreateWorkflowChainToggleResponseChainFromJSON(json: any): CreateWorkflowChainToggleResponseChain {
  return CreateWorkflowChainToggleResponseChainFromJSONTyped(json, false);
}

export function CreateWorkflowChainToggleResponseChainFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowChainToggleResponseChain {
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
  };
}

export function CreateWorkflowChainToggleResponseChainToJSON(value?: CreateWorkflowChainToggleResponseChain | null): any {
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
  };
}

