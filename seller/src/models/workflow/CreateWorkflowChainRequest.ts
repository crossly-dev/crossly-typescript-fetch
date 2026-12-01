import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowChainRequestSteps,
  CreateWorkflowChainRequestStepsFromJSON,
  CreateWorkflowChainRequestStepsFromJSONTyped,
  CreateWorkflowChainRequestStepsToJSON,
} from './CreateWorkflowChainRequestSteps.ts';

export interface CreateWorkflowChainRequest {
  name: string;
  triggerId: string;
  steps: Array<CreateWorkflowChainRequestSteps>;
  triggerConfig?: { [key: string]: any; };
  isActive?: boolean;
}

export function CreateWorkflowChainRequestFromJSON(json: any): CreateWorkflowChainRequest {
  return CreateWorkflowChainRequestFromJSONTyped(json, false);
}

export function CreateWorkflowChainRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowChainRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'triggerId': json['triggerId'],
    'steps': ((json['steps'] as Array<any>).map(CreateWorkflowChainRequestStepsFromJSON)),
    'triggerConfig': !exists(json, 'triggerConfig') ? undefined : json['triggerConfig'],
    'isActive': !exists(json, 'isActive') ? undefined : json['isActive'],
  };
}

export function CreateWorkflowChainRequestToJSON(value?: CreateWorkflowChainRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'triggerId': value.triggerId,
    'steps': ((value.steps as Array<any>).map(CreateWorkflowChainRequestStepsToJSON)),
    'triggerConfig': value.triggerConfig,
    'isActive': value.isActive,
  };
}

