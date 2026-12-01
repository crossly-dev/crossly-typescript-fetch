import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProfilePublishResponseDataDocument,
  CreateProfilePublishResponseDataDocumentFromJSON,
  CreateProfilePublishResponseDataDocumentFromJSONTyped,
  CreateProfilePublishResponseDataDocumentToJSON,
} from './CreateProfilePublishResponseDataDocument.ts';

export interface CreateProfilePublishResponseData {
  handle: string;
  document?: CreateProfilePublishResponseDataDocument | null;
  publishedAt?: string | null;
}

export function CreateProfilePublishResponseDataFromJSON(json: any): CreateProfilePublishResponseData {
  return CreateProfilePublishResponseDataFromJSONTyped(json, false);
}

export function CreateProfilePublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfilePublishResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
    'document': !exists(json, 'document') ? undefined : CreateProfilePublishResponseDataDocumentFromJSON(json['document']),
    'publishedAt': !exists(json, 'publishedAt') ? undefined : json['publishedAt'],
  };
}

export function CreateProfilePublishResponseDataToJSON(value?: CreateProfilePublishResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'document': CreateProfilePublishResponseDataDocumentToJSON(value.document),
    'publishedAt': value.publishedAt,
  };
}

