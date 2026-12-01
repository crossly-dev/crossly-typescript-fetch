import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorCardGamesItemSpecCover,
  ListCreatorCardGamesItemSpecCoverFromJSON,
  ListCreatorCardGamesItemSpecCoverFromJSONTyped,
  ListCreatorCardGamesItemSpecCoverToJSON,
} from './ListCreatorCardGamesItemSpecCover.ts';
import {
  ListCreatorCardGamesItemSpecWin,
  ListCreatorCardGamesItemSpecWinFromJSON,
  ListCreatorCardGamesItemSpecWinFromJSONTyped,
  ListCreatorCardGamesItemSpecWinToJSON,
} from './ListCreatorCardGamesItemSpecWin.ts';

export interface ListCreatorCardGamesItemSpec {
  name: string;
  description: string;
  gameId: string;
  win: ListCreatorCardGamesItemSpecWin;
  setCode: string;
  setIds: Array<string>;
  deckSize: number;
  copiesPerCard: number;
  cover: ListCreatorCardGamesItemSpecCover;
  setTitle: string;
}

export function ListCreatorCardGamesItemSpecFromJSON(json: any): ListCreatorCardGamesItemSpec {
  return ListCreatorCardGamesItemSpecFromJSONTyped(json, false);
}

export function ListCreatorCardGamesItemSpecFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCardGamesItemSpec {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'description': json['description'],
    'gameId': json['gameId'],
    'win': ListCreatorCardGamesItemSpecWinFromJSON(json['win']),
    'setCode': json['setCode'],
    'setIds': json['setIds'],
    'deckSize': json['deckSize'],
    'copiesPerCard': json['copiesPerCard'],
    'cover': ListCreatorCardGamesItemSpecCoverFromJSON(json['cover']),
    'setTitle': json['setTitle'],
  };
}

export function ListCreatorCardGamesItemSpecToJSON(value?: ListCreatorCardGamesItemSpec | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'gameId': value.gameId,
    'win': ListCreatorCardGamesItemSpecWinToJSON(value.win),
    'setCode': value.setCode,
    'setIds': value.setIds,
    'deckSize': value.deckSize,
    'copiesPerCard': value.copiesPerCard,
    'cover': ListCreatorCardGamesItemSpecCoverToJSON(value.cover),
    'setTitle': value.setTitle,
  };
}

