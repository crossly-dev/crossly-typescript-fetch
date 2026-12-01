import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowDraftFromPromptResponseDataSteps {
  nodeId: string;
  type: string;
  label: string;
  name: string;
  kind: CreateWorkflowDraftFromPromptResponseDataStepsKindEnum;
  risk: CreateWorkflowDraftFromPromptResponseDataStepsRiskEnum;
  /**
   * One plain sentence: the model's, else the node's own description.
   */
  explain: string;
  /**
   * The step this one follows (node id), null for the trigger.
   */
  after?: string | null;
  /**
   * The output port of `after` it hangs off, null for the trigger.
   */
  port?: string | null;
}

export enum CreateWorkflowDraftFromPromptResponseDataStepsKindEnum {
  Data = 'data',
  Action = 'action',
  Trigger = 'trigger',
  Read = 'read',
  Flow = 'flow'
}/**
*/
export enum CreateWorkflowDraftFromPromptResponseDataStepsRiskEnum {
  Read = 'read',
  Money = 'money',
  Write = 'write',
  Destructive = 'destructive'
}

export function CreateWorkflowDraftFromPromptResponseDataStepsFromJSON(json: any): CreateWorkflowDraftFromPromptResponseDataSteps {
  return CreateWorkflowDraftFromPromptResponseDataStepsFromJSONTyped(json, false);
}

export function CreateWorkflowDraftFromPromptResponseDataStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDraftFromPromptResponseDataSteps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nodeId': json['nodeId'],
    'type': json['type'],
    'label': json['label'],
    'name': json['name'],
    'kind': json['kind'],
    'risk': json['risk'],
    'explain': json['explain'],
    'after': !exists(json, 'after') ? undefined : json['after'],
    'port': !exists(json, 'port') ? undefined : json['port'],
  };
}

export function CreateWorkflowDraftFromPromptResponseDataStepsToJSON(value?: CreateWorkflowDraftFromPromptResponseDataSteps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nodeId': value.nodeId,
    'type': value.type,
    'label': value.label,
    'name': value.name,
    'kind': value.kind,
    'risk': value.risk,
    'explain': value.explain,
    'after': value.after,
    'port': value.port,
  };
}

