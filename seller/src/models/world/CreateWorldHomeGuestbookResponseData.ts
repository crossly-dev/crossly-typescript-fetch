import { exists, mapValues } from '../../runtime.ts';
import {
  NameObject,
  NameObjectFromJSON,
  NameObjectFromJSONTyped,
  NameObjectToJSON,
} from '../common/NameObject.ts';

export interface CreateWorldHomeGuestbookResponseData {
  id: string;
  author: NameObject;
  body: string;
  createdAt: string;
  mine: boolean;
}

export function CreateWorldHomeGuestbookResponseDataFromJSON(json: any): CreateWorldHomeGuestbookResponseData {
  return CreateWorldHomeGuestbookResponseDataFromJSONTyped(json, false);
}

export function CreateWorldHomeGuestbookResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHomeGuestbookResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'author': NameObjectFromJSON(json['author']),
    'body': json['body'],
    'createdAt': json['createdAt'],
    'mine': json['mine'],
  };
}

export function CreateWorldHomeGuestbookResponseDataToJSON(value?: CreateWorldHomeGuestbookResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'author': NameObjectToJSON(value.author),
    'body': value.body,
    'createdAt': value.createdAt,
    'mine': value.mine,
  };
}

