import { exists, mapValues } from '../../runtime.ts';
import {
  CreatorCardSetResponseDataCheck,
  CreatorCardSetResponseDataCheckFromJSON,
  CreatorCardSetResponseDataCheckFromJSONTyped,
  CreatorCardSetResponseDataCheckToJSON,
} from './CreatorCardSetResponseDataCheck.ts';
import {
  CreatorCardSetResponseDataDraft,
  CreatorCardSetResponseDataDraftFromJSON,
  CreatorCardSetResponseDataDraftFromJSONTyped,
  CreatorCardSetResponseDataDraftToJSON,
} from './CreatorCardSetResponseDataDraft.ts';

export interface CreatorCardSetResponseData {
  id: string;
  name: string;
  updatedAt: string;
  check: CreatorCardSetResponseDataCheck;
  publishedAt?: string | null;
  gameId: string;
  setCode: string;
  publishedVersion?: number | null;
  publishedSemver?: string | null;
  draft: CreatorCardSetResponseDataDraft;
}

export function CreatorCardSetResponseDataFromJSON(json: any): CreatorCardSetResponseData {
  return CreatorCardSetResponseDataFromJSONTyped(json, false);
}

export function CreatorCardSetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'updatedAt': json['updatedAt'],
    'check': CreatorCardSetResponseDataCheckFromJSON(json['check']),
    'publishedAt': !exists(json, 'publishedAt') ? undefined : json['publishedAt'],
    'gameId': json['gameId'],
    'setCode': json['setCode'],
    'publishedVersion': !exists(json, 'publishedVersion') ? undefined : json['publishedVersion'],
    'publishedSemver': !exists(json, 'publishedSemver') ? undefined : json['publishedSemver'],
    'draft': CreatorCardSetResponseDataDraftFromJSON(json['draft']),
  };
}

export function CreatorCardSetResponseDataToJSON(value?: CreatorCardSetResponseData | null): any {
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
    'gameId': value.gameId,
    'setCode': value.setCode,
    'publishedVersion': value.publishedVersion,
    'publishedSemver': value.publishedSemver,
    'draft': CreatorCardSetResponseDataDraftToJSON(value.draft),
  };
}

