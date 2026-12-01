import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorCardGamesItemSpecCover {
  kind: string;
  cardId?: string;
  accent?: string;
}

export function ListCreatorCardGamesItemSpecCoverFromJSON(json: any): ListCreatorCardGamesItemSpecCover {
  return ListCreatorCardGamesItemSpecCoverFromJSONTyped(json, false);
}

export function ListCreatorCardGamesItemSpecCoverFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCardGamesItemSpecCover {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'cardId': !exists(json, 'cardId') ? undefined : json['cardId'],
    'accent': !exists(json, 'accent') ? undefined : json['accent'],
  };
}

export function ListCreatorCardGamesItemSpecCoverToJSON(value?: ListCreatorCardGamesItemSpecCover | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'cardId': value.cardId,
    'accent': value.accent,
  };
}

