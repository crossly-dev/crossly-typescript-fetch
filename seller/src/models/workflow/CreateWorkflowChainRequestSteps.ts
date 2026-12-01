import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowChainRequestSteps {
  stepType: CreateWorkflowChainRequestStepsStepTypeEnum;
  actionId?: string;
  actionConfig?: { [key: string]: any; };
  waitMs?: number;
}

export enum CreateWorkflowChainRequestStepsStepTypeEnum {
  Action = 'action',
  Condition = 'condition',
  Wait = 'wait'
}

export function CreateWorkflowChainRequestStepsFromJSON(json: any): CreateWorkflowChainRequestSteps {
  return CreateWorkflowChainRequestStepsFromJSONTyped(json, false);
}

export function CreateWorkflowChainRequestStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowChainRequestSteps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stepType': json['stepType'],
    'actionId': !exists(json, 'actionId') ? undefined : json['actionId'],
    'actionConfig': !exists(json, 'actionConfig') ? undefined : json['actionConfig'],
    'waitMs': !exists(json, 'waitMs') ? undefined : json['waitMs'],
  };
}

export function CreateWorkflowChainRequestStepsToJSON(value?: CreateWorkflowChainRequestSteps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stepType': value.stepType,
    'actionId': value.actionId,
    'actionConfig': value.actionConfig,
    'waitMs': value.waitMs,
  };
}

