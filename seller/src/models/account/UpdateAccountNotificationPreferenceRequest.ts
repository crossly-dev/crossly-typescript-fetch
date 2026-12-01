import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateAccountNotificationPreferenceRequestChanges,
  UpdateAccountNotificationPreferenceRequestChangesFromJSON,
  UpdateAccountNotificationPreferenceRequestChangesFromJSONTyped,
  UpdateAccountNotificationPreferenceRequestChangesToJSON,
} from './UpdateAccountNotificationPreferenceRequestChanges.ts';

export interface UpdateAccountNotificationPreferenceRequest {
  changes: Array<UpdateAccountNotificationPreferenceRequestChanges>;
}

export function UpdateAccountNotificationPreferenceRequestFromJSON(json: any): UpdateAccountNotificationPreferenceRequest {
  return UpdateAccountNotificationPreferenceRequestFromJSONTyped(json, false);
}

export function UpdateAccountNotificationPreferenceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAccountNotificationPreferenceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'changes': ((json['changes'] as Array<any>).map(UpdateAccountNotificationPreferenceRequestChangesFromJSON)),
  };
}

export function UpdateAccountNotificationPreferenceRequestToJSON(value?: UpdateAccountNotificationPreferenceRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'changes': ((value.changes as Array<any>).map(UpdateAccountNotificationPreferenceRequestChangesToJSON)),
  };
}

