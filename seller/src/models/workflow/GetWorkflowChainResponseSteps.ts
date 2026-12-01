import { exists, mapValues } from '../../runtime.ts';
export interface GetWorkflowChainResponseSteps {
  id: string;
  chainId: string;
  position: number;
  stepType: string;
  actionId?: string | null;
  actionConfig: { [key: string]: any; };
  waitMs?: number | null;
}

export function GetWorkflowChainResponseStepsFromJSON(json: any): GetWorkflowChainResponseSteps {
  return GetWorkflowChainResponseStepsFromJSONTyped(json, false);
}

export function GetWorkflowChainResponseStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowChainResponseSteps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'chainId': json['chainId'],
    'position': json['position'],
    'stepType': json['stepType'],
    'actionId': !exists(json, 'actionId') ? undefined : json['actionId'],
    'actionConfig': json['actionConfig'],
    'waitMs': !exists(json, 'waitMs') ? undefined : json['waitMs'],
  };
}

export function GetWorkflowChainResponseStepsToJSON(value?: GetWorkflowChainResponseSteps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'chainId': value.chainId,
    'position': value.position,
    'stepType': value.stepType,
    'actionId': value.actionId,
    'actionConfig': value.actionConfig,
    'waitMs': value.waitMs,
  };
}

