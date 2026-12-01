import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorCardGamesItemCoverCards {
  cardId: string;
  name: string;
  artUrl?: string | null;
}

export function ListCreatorCardGamesItemCoverCardsFromJSON(json: any): ListCreatorCardGamesItemCoverCards {
  return ListCreatorCardGamesItemCoverCardsFromJSONTyped(json, false);
}

export function ListCreatorCardGamesItemCoverCardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCardGamesItemCoverCards {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cardId': json['cardId'],
    'name': json['name'],
    'artUrl': !exists(json, 'artUrl') ? undefined : json['artUrl'],
  };
}

export function ListCreatorCardGamesItemCoverCardsToJSON(value?: ListCreatorCardGamesItemCoverCards | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cardId': value.cardId,
    'name': value.name,
    'artUrl': value.artUrl,
  };
}

