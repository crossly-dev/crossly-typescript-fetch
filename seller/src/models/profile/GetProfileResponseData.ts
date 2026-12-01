import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProfilePublishResponseDataDocument,
  CreateProfilePublishResponseDataDocumentFromJSON,
  CreateProfilePublishResponseDataDocumentFromJSONTyped,
  CreateProfilePublishResponseDataDocumentToJSON,
} from './CreateProfilePublishResponseDataDocument.ts';
import {
  GetProfileResponseDataDraft,
  GetProfileResponseDataDraftFromJSON,
  GetProfileResponseDataDraftFromJSONTyped,
  GetProfileResponseDataDraftToJSON,
} from './GetProfileResponseDataDraft.ts';

export interface GetProfileResponseData {
  handle: string;
  document?: CreateProfilePublishResponseDataDocument | null;
  draft: GetProfileResponseDataDraft;
  publishedAt?: string | null;
  draftUpdatedAt?: string | null;
  hasUnpublishedChanges: boolean;
}

export function GetProfileResponseDataFromJSON(json: any): GetProfileResponseData {
  return GetProfileResponseDataFromJSONTyped(json, false);
}

export function GetProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
    'document': !exists(json, 'document') ? undefined : CreateProfilePublishResponseDataDocumentFromJSON(json['document']),
    'draft': GetProfileResponseDataDraftFromJSON(json['draft']),
    'publishedAt': !exists(json, 'publishedAt') ? undefined : json['publishedAt'],
    'draftUpdatedAt': !exists(json, 'draftUpdatedAt') ? undefined : json['draftUpdatedAt'],
    'hasUnpublishedChanges': json['hasUnpublishedChanges'],
  };
}

export function GetProfileResponseDataToJSON(value?: GetProfileResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'document': CreateProfilePublishResponseDataDocumentToJSON(value.document),
    'draft': GetProfileResponseDataDraftToJSON(value.draft),
    'publishedAt': value.publishedAt,
    'draftUpdatedAt': value.draftUpdatedAt,
    'hasUnpublishedChanges': value.hasUnpublishedChanges,
  };
}

