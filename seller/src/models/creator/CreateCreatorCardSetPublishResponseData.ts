import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorCardGamePublishResponseDataSubmitted,
  CreateCreatorCardGamePublishResponseDataSubmittedFromJSON,
  CreateCreatorCardGamePublishResponseDataSubmittedFromJSONTyped,
  CreateCreatorCardGamePublishResponseDataSubmittedToJSON,
} from './CreateCreatorCardGamePublishResponseDataSubmitted.ts';
import {
  CreatorCardSetResponseDataCheck,
  CreatorCardSetResponseDataCheckFromJSON,
  CreatorCardSetResponseDataCheckFromJSONTyped,
  CreatorCardSetResponseDataCheckToJSON,
} from '../common/CreatorCardSetResponseDataCheck.ts';
import {
  CreatorCardSetResponseDataDraft,
  CreatorCardSetResponseDataDraftFromJSON,
  CreatorCardSetResponseDataDraftFromJSONTyped,
  CreatorCardSetResponseDataDraftToJSON,
} from '../common/CreatorCardSetResponseDataDraft.ts';

export interface CreateCreatorCardSetPublishResponseData {
  id: string;
  name: string;
  updatedAt: string;
  check: CreatorCardSetResponseDataCheck;
  publishedAt?: string | null;
  submitted: CreateCreatorCardGamePublishResponseDataSubmitted;
  gameId: string;
  setCode: string;
  publishedVersion?: number | null;
  publishedSemver?: string | null;
  draft: CreatorCardSetResponseDataDraft;
}

export function CreateCreatorCardSetPublishResponseDataFromJSON(json: any): CreateCreatorCardSetPublishResponseData {
  return CreateCreatorCardSetPublishResponseDataFromJSONTyped(json, false);
}

export function CreateCreatorCardSetPublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCardSetPublishResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'updatedAt': json['updatedAt'],
    'check': CreatorCardSetResponseDataCheckFromJSON(json['check']),
    'publishedAt': !exists(json, 'publishedAt') ? undefined : json['publishedAt'],
    'submitted': CreateCreatorCardGamePublishResponseDataSubmittedFromJSON(json['submitted']),
    'gameId': json['gameId'],
    'setCode': json['setCode'],
    'publishedVersion': !exists(json, 'publishedVersion') ? undefined : json['publishedVersion'],
    'publishedSemver': !exists(json, 'publishedSemver') ? undefined : json['publishedSemver'],
    'draft': CreatorCardSetResponseDataDraftFromJSON(json['draft']),
  };
}

export function CreateCreatorCardSetPublishResponseDataToJSON(value?: CreateCreatorCardSetPublishResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'updatedAt': value.updatedAt,
    'check': CreatorCardSetResponseDataCheckToJSON(value.check),
    'publishedAt': value.publishedAt,
    'submitted': CreateCreatorCardGamePublishResponseDataSubmittedToJSON(value.submitted),
    'gameId': value.gameId,
    'setCode': value.setCode,
    'publishedVersion': value.publishedVersion,
    'publishedSemver': value.publishedSemver,
    'draft': CreatorCardSetResponseDataDraftToJSON(value.draft),
  };
}

