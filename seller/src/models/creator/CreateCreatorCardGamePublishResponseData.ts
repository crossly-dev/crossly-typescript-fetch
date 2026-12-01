import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCreatorCardGamePublishResponseDataSubmitted,
  CreateCreatorCardGamePublishResponseDataSubmittedFromJSON,
  CreateCreatorCardGamePublishResponseDataSubmittedFromJSONTyped,
  CreateCreatorCardGamePublishResponseDataSubmittedToJSON,
} from './CreateCreatorCardGamePublishResponseDataSubmitted.ts';
import {
  ListCreatorCardGamesItemCheck,
  ListCreatorCardGamesItemCheckFromJSON,
  ListCreatorCardGamesItemCheckFromJSONTyped,
  ListCreatorCardGamesItemCheckToJSON,
} from './ListCreatorCardGamesItemCheck.ts';
import {
  ListCreatorCardGamesItemCoverCards,
  ListCreatorCardGamesItemCoverCardsFromJSON,
  ListCreatorCardGamesItemCoverCardsFromJSONTyped,
  ListCreatorCardGamesItemCoverCardsToJSON,
} from './ListCreatorCardGamesItemCoverCards.ts';
import {
  ListCreatorCardGamesItemSets,
  ListCreatorCardGamesItemSetsFromJSON,
  ListCreatorCardGamesItemSetsFromJSONTyped,
  ListCreatorCardGamesItemSetsToJSON,
} from './ListCreatorCardGamesItemSets.ts';
import {
  ListCreatorCardGamesItemSpec,
  ListCreatorCardGamesItemSpecFromJSON,
  ListCreatorCardGamesItemSpecFromJSONTyped,
  ListCreatorCardGamesItemSpecToJSON,
} from './ListCreatorCardGamesItemSpec.ts';

export interface CreateCreatorCardGamePublishResponseData {
  id: string;
  name: string;
  updatedAt: string;
  check: ListCreatorCardGamesItemCheck;
  publishedAt?: string | null;
  submitted: CreateCreatorCardGamePublishResponseDataSubmitted;
  gameId: string;
  /**
   * The picked sets, as the creator knows them (missing ones dropped; the check names them).
   */
  sets: Array<ListCreatorCardGamesItemSets>;
  setCode: string;
  publishedVersion?: number | null;
  publishedSemver?: string | null;
  /**
   * The picked cards that have art: what the cover can be (`cover: { kind: 'card', cardId }`).
   */
  coverCards: Array<ListCreatorCardGamesItemCoverCards>;
  spec: ListCreatorCardGamesItemSpec;
}

export function CreateCreatorCardGamePublishResponseDataFromJSON(json: any): CreateCreatorCardGamePublishResponseData {
  return CreateCreatorCardGamePublishResponseDataFromJSONTyped(json, false);
}

export function CreateCreatorCardGamePublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCardGamePublishResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'updatedAt': json['updatedAt'],
    'check': ListCreatorCardGamesItemCheckFromJSON(json['check']),
    'publishedAt': !exists(json, 'publishedAt') ? undefined : json['publishedAt'],
    'submitted': CreateCreatorCardGamePublishResponseDataSubmittedFromJSON(json['submitted']),
    'gameId': json['gameId'],
    'sets': ((json['sets'] as Array<any>).map(ListCreatorCardGamesItemSetsFromJSON)),
    'setCode': json['setCode'],
    'publishedVersion': !exists(json, 'publishedVersion') ? undefined : json['publishedVersion'],
    'publishedSemver': !exists(json, 'publishedSemver') ? undefined : json['publishedSemver'],
    'coverCards': ((json['coverCards'] as Array<any>).map(ListCreatorCardGamesItemCoverCardsFromJSON)),
    'spec': ListCreatorCardGamesItemSpecFromJSON(json['spec']),
  };
}

export function CreateCreatorCardGamePublishResponseDataToJSON(value?: CreateCreatorCardGamePublishResponseData | null): any {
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
    'check': ListCreatorCardGamesItemCheckToJSON(value.check),
    'publishedAt': value.publishedAt,
    'submitted': CreateCreatorCardGamePublishResponseDataSubmittedToJSON(value.submitted),
    'gameId': value.gameId,
    'sets': ((value.sets as Array<any>).map(ListCreatorCardGamesItemSetsToJSON)),
    'setCode': value.setCode,
    'publishedVersion': value.publishedVersion,
    'publishedSemver': value.publishedSemver,
    'coverCards': ((value.coverCards as Array<any>).map(ListCreatorCardGamesItemCoverCardsToJSON)),
    'spec': ListCreatorCardGamesItemSpecToJSON(value.spec),
  };
}

