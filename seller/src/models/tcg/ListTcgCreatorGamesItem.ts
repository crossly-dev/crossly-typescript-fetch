import { exists, mapValues } from '../../runtime.ts';
import {
  CodeName,
  CodeNameFromJSON,
  CodeNameFromJSONTyped,
  CodeNameToJSON,
} from '../common/CodeName.ts';
import {
  GetTcgCreatorGameResponseDataFrame,
  GetTcgCreatorGameResponseDataFrameFromJSON,
  GetTcgCreatorGameResponseDataFrameFromJSONTyped,
  GetTcgCreatorGameResponseDataFrameToJSON,
} from './GetTcgCreatorGameResponseDataFrame.ts';

export interface ListTcgCreatorGamesItem {
  id: string;
  name: string;
  setCode: string;
  set: CodeName;
  description: string;
  minutes: number;
  rating: ListTcgCreatorGamesItemRatingEnum;
  frame?: GetTcgCreatorGameResponseDataFrame | null;
  thumbUrl?: string | null;
  releasedAt?: Date | null;
  creatorUserId: string;
}

export enum ListTcgCreatorGamesItemRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen'
}

export function ListTcgCreatorGamesItemFromJSON(json: any): ListTcgCreatorGamesItem {
  return ListTcgCreatorGamesItemFromJSONTyped(json, false);
}

export function ListTcgCreatorGamesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgCreatorGamesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'setCode': json['setCode'],
    'set': CodeNameFromJSON(json['set']),
    'description': json['description'],
    'minutes': json['minutes'],
    'rating': json['rating'],
    'frame': !exists(json, 'frame') ? undefined : GetTcgCreatorGameResponseDataFrameFromJSON(json['frame']),
    'thumbUrl': !exists(json, 'thumbUrl') ? undefined : json['thumbUrl'],
    'releasedAt': !exists(json, 'releasedAt') ? undefined : (json['releasedAt'] === null ? null : new Date(json['releasedAt'])),
    'creatorUserId': json['creatorUserId'],
  };
}

export function ListTcgCreatorGamesItemToJSON(value?: ListTcgCreatorGamesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'setCode': value.setCode,
    'set': CodeNameToJSON(value.set),
    'description': value.description,
    'minutes': value.minutes,
    'rating': value.rating,
    'frame': GetTcgCreatorGameResponseDataFrameToJSON(value.frame),
    'thumbUrl': value.thumbUrl,
    'releasedAt': value.releasedAt === undefined ? undefined : (value.releasedAt === null ? null : value.releasedAt.toISOString()),
    'creatorUserId': value.creatorUserId,
  };
}

