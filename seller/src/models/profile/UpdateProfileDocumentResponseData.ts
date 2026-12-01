import { exists, mapValues } from '../../runtime.ts';
import {
  GetProfileResponseDataDraft,
  GetProfileResponseDataDraftFromJSON,
  GetProfileResponseDataDraftFromJSONTyped,
  GetProfileResponseDataDraftToJSON,
} from './GetProfileResponseDataDraft.ts';

export interface UpdateProfileDocumentResponseData {
  handle: string;
  draft: GetProfileResponseDataDraft;
  draftUpdatedAt?: string | null;
  hasUnpublishedChanges: boolean;
}

export function UpdateProfileDocumentResponseDataFromJSON(json: any): UpdateProfileDocumentResponseData {
  return UpdateProfileDocumentResponseDataFromJSONTyped(json, false);
}

export function UpdateProfileDocumentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProfileDocumentResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
    'draft': GetProfileResponseDataDraftFromJSON(json['draft']),
    'draftUpdatedAt': !exists(json, 'draftUpdatedAt') ? undefined : json['draftUpdatedAt'],
    'hasUnpublishedChanges': json['hasUnpublishedChanges'],
  };
}

export function UpdateProfileDocumentResponseDataToJSON(value?: UpdateProfileDocumentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'draft': GetProfileResponseDataDraftToJSON(value.draft),
    'draftUpdatedAt': value.draftUpdatedAt,
    'hasUnpublishedChanges': value.hasUnpublishedChanges,
  };
}

