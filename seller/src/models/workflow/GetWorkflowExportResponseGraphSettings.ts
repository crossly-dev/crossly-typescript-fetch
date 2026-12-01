import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowExportResponseGraphSettingsLegacy,
  GetWorkflowExportResponseGraphSettingsLegacyFromJSON,
  GetWorkflowExportResponseGraphSettingsLegacyFromJSONTyped,
  GetWorkflowExportResponseGraphSettingsLegacyToJSON,
} from './GetWorkflowExportResponseGraphSettingsLegacy.ts';

export interface GetWorkflowExportResponseGraphSettings {
  /**
   * IANA zone for schedule triggers, $now/$today and "business hours" waits. Default: the seller's zone, else UTC.
   */
  timezone?: string | null;
  /**
   * What a node error does when the node itself says `onError: 'inherit'` (the default).
   */
  onError?: GetWorkflowExportResponseGraphSettingsOnErrorEnum;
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
  legacy?: GetWorkflowExportResponseGraphSettingsLegacy | null;
}

export enum GetWorkflowExportResponseGraphSettingsOnErrorEnum {
  Continue = 'continue',
  Stop = 'stop'
}

export function GetWorkflowExportResponseGraphSettingsFromJSON(json: any): GetWorkflowExportResponseGraphSettings {
  return GetWorkflowExportResponseGraphSettingsFromJSONTyped(json, false);
}

export function GetWorkflowExportResponseGraphSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowExportResponseGraphSettings {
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
    'legacy': !exists(json, 'legacy') ? undefined : GetWorkflowExportResponseGraphSettingsLegacyFromJSON(json['legacy']),
  };
}

export function GetWorkflowExportResponseGraphSettingsToJSON(value?: GetWorkflowExportResponseGraphSettings | null): any {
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
    'legacy': GetWorkflowExportResponseGraphSettingsLegacyToJSON(value.legacy),
  };
}

