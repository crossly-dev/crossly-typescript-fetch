import { exists, mapValues } from '../../runtime.ts';
import {
  AutomationResponseDataQuietHours,
  AutomationResponseDataQuietHoursFromJSON,
  AutomationResponseDataQuietHoursFromJSONTyped,
  AutomationResponseDataQuietHoursToJSON,
} from '../common/AutomationResponseDataQuietHours.ts';

export interface UpdateAutomationGuardrailRequest {
  paused?: boolean;
  pausedUntil?: string | null;
  quietHours?: AutomationResponseDataQuietHours | null;
  platformCaps?: { [key: string]: any; };
  maxSingleDropBps?: number | null;
  maxDropPer30dBps?: number | null;
  protectedTags?: Array<string>;
  minMarginBps?: number | null;
}

export function UpdateAutomationGuardrailRequestFromJSON(json: any): UpdateAutomationGuardrailRequest {
  return UpdateAutomationGuardrailRequestFromJSONTyped(json, false);
}

export function UpdateAutomationGuardrailRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAutomationGuardrailRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paused': !exists(json, 'paused') ? undefined : json['paused'],
    'pausedUntil': !exists(json, 'pausedUntil') ? undefined : json['pausedUntil'],
    'quietHours': !exists(json, 'quietHours') ? undefined : AutomationResponseDataQuietHoursFromJSON(json['quietHours']),
    'platformCaps': !exists(json, 'platformCaps') ? undefined : json['platformCaps'],
    'maxSingleDropBps': !exists(json, 'maxSingleDropBps') ? undefined : json['maxSingleDropBps'],
    'maxDropPer30dBps': !exists(json, 'maxDropPer30dBps') ? undefined : json['maxDropPer30dBps'],
    'protectedTags': !exists(json, 'protectedTags') ? undefined : json['protectedTags'],
    'minMarginBps': !exists(json, 'minMarginBps') ? undefined : json['minMarginBps'],
  };
}

export function UpdateAutomationGuardrailRequestToJSON(value?: UpdateAutomationGuardrailRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paused': value.paused,
    'pausedUntil': value.pausedUntil,
    'quietHours': AutomationResponseDataQuietHoursToJSON(value.quietHours),
    'platformCaps': value.platformCaps,
    'maxSingleDropBps': value.maxSingleDropBps,
    'maxDropPer30dBps': value.maxDropPer30dBps,
    'protectedTags': value.protectedTags,
    'minMarginBps': value.minMarginBps,
  };
}

