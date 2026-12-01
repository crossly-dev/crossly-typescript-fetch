import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowDraftFromPromptResponseDataGraphSettings {
  /**
   * IANA zone for schedule triggers, $now/$today and "business hours" waits. Default: the seller's zone, else UTC.
   */
  timezone?: string | null;
  /**
   * What a node error does when the node itself says `onError: 'inherit'` (the default).
   */
  onError?: CreateWorkflowDraftFromPromptResponseDataGraphSettingsOnErrorEnum;
  /**
   * A workflow (with an `on.workflow_error` trigger) that runs when this one fails.
   */
  errorWorkflowId?: string | null;
  /**
   * Concurrent runs of this workflow; extra runs queue. Default 5.
   */
  maxConcurrentRuns?: number | null;
  /**
   * Static named values available as $vars in expressions.
   */
  vars?: { [key: string]: any; } | null;
  /**
   * Keep full per-node item data for successful runs (failed runs always keep it). Default true.
   */
  saveSuccessData?: boolean | null;
  /**
   * Push the seller when a live run fails. Default true.
   */
  notifyOnFailure?: boolean | null;
  /**
   * Set on a workflow converted from a legacy automation rule / chain (docs/WORKFLOWS.md §10): which legacy row it
   * came from and that row's definition at conversion time. Clients keep it untouched.
   */
  legacy?: { [key: string]: any; } | null;
}

export enum CreateWorkflowDraftFromPromptResponseDataGraphSettingsOnErrorEnum {
  Continue = 'continue',
  Stop = 'stop'
}

export function CreateWorkflowDraftFromPromptResponseDataGraphSettingsFromJSON(json: any): CreateWorkflowDraftFromPromptResponseDataGraphSettings {
  return CreateWorkflowDraftFromPromptResponseDataGraphSettingsFromJSONTyped(json, false);
}

export function CreateWorkflowDraftFromPromptResponseDataGraphSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDraftFromPromptResponseDataGraphSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'timezone': !exists(json, 'timezone') ? undefined : json['timezone'],
    'onError': !exists(json, 'onError') ? undefined : json['onError'],
    'errorWorkflowId': !exists(json, 'errorWorkflowId') ? undefined : json['errorWorkflowId'],
    'maxConcurrentRuns': !exists(json, 'maxConcurrentRuns') ? undefined : json['maxConcurrentRuns'],
    'vars': !exists(json, 'vars') ? undefined : json['vars'],
    'saveSuccessData': !exists(json, 'saveSuccessData') ? undefined : json['saveSuccessData'],
    'notifyOnFailure': !exists(json, 'notifyOnFailure') ? undefined : json['notifyOnFailure'],
    'legacy': !exists(json, 'legacy') ? undefined : json['legacy'],
  };
}

export function CreateWorkflowDraftFromPromptResponseDataGraphSettingsToJSON(value?: CreateWorkflowDraftFromPromptResponseDataGraphSettings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'timezone': value.timezone,
    'onError': value.onError,
    'errorWorkflowId': value.errorWorkflowId,
    'maxConcurrentRuns': value.maxConcurrentRuns,
    'vars': value.vars,
    'saveSuccessData': value.saveSuccessData,
    'notifyOnFailure': value.notifyOnFailure,
    'legacy': value.legacy,
  };
}

