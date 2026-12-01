import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceActivityRevertResponseDataRejected,
  CreateWorldExperienceActivityRevertResponseDataRejectedFromJSON,
  CreateWorldExperienceActivityRevertResponseDataRejectedFromJSONTyped,
  CreateWorldExperienceActivityRevertResponseDataRejectedToJSON,
} from './CreateWorldExperienceActivityRevertResponseDataRejected.ts';
import {
  CreateWorldExperiencePlaceAssistantApplyResponseDataChanges,
  CreateWorldExperiencePlaceAssistantApplyResponseDataChangesFromJSON,
  CreateWorldExperiencePlaceAssistantApplyResponseDataChangesFromJSONTyped,
  CreateWorldExperiencePlaceAssistantApplyResponseDataChangesToJSON,
} from './CreateWorldExperiencePlaceAssistantApplyResponseDataChanges.ts';

export interface CreateWorldExperiencePlaceAssistantApplyResponseData {
  applied: number;
  rejected: Array<CreateWorldExperienceActivityRevertResponseDataRejected>;
  seq: number;
  activityId?: string | null;
  duplicate: boolean;
  /**
   * Per accepted change: its summary and why it did not apply (empty = applied).
   */
  changes: Array<CreateWorldExperiencePlaceAssistantApplyResponseDataChanges>;
}

export function CreateWorldExperiencePlaceAssistantApplyResponseDataFromJSON(json: any): CreateWorldExperiencePlaceAssistantApplyResponseData {
  return CreateWorldExperiencePlaceAssistantApplyResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceAssistantApplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantApplyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'applied': json['applied'],
    'rejected': ((json['rejected'] as Array<any>).map(CreateWorldExperienceActivityRevertResponseDataRejectedFromJSON)),
    'seq': json['seq'],
    'activityId': !exists(json, 'activityId') ? undefined : json['activityId'],
    'duplicate': json['duplicate'],
    'changes': ((json['changes'] as Array<any>).map(CreateWorldExperiencePlaceAssistantApplyResponseDataChangesFromJSON)),
  };
}

export function CreateWorldExperiencePlaceAssistantApplyResponseDataToJSON(value?: CreateWorldExperiencePlaceAssistantApplyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'applied': value.applied,
    'rejected': ((value.rejected as Array<any>).map(CreateWorldExperienceActivityRevertResponseDataRejectedToJSON)),
    'seq': value.seq,
    'activityId': value.activityId,
    'duplicate': value.duplicate,
    'changes': ((value.changes as Array<any>).map(CreateWorldExperiencePlaceAssistantApplyResponseDataChangesToJSON)),
  };
}

