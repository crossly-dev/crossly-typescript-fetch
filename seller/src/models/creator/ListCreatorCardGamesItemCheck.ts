import { exists, mapValues } from '../../runtime.ts';
import {
  PathMessage,
  PathMessageFromJSON,
  PathMessageFromJSONTyped,
  PathMessageToJSON,
} from '../common/PathMessage.ts';

export interface ListCreatorCardGamesItemCheck {
  ok: boolean;
  issues: Array<PathMessage>;
  /**
   * tcgStaticConformance problems, then bot-game problems when `games` > 0.
   */
  conformance: Array<string>;
  cards: number;
  starters: number;
}

export function ListCreatorCardGamesItemCheckFromJSON(json: any): ListCreatorCardGamesItemCheck {
  return ListCreatorCardGamesItemCheckFromJSONTyped(json, false);
}

export function ListCreatorCardGamesItemCheckFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCardGamesItemCheck {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'issues': ((json['issues'] as Array<any>).map(PathMessageFromJSON)),
    'conformance': json['conformance'],
    'cards': json['cards'],
    'starters': json['starters'],
  };
}

export function ListCreatorCardGamesItemCheckToJSON(value?: ListCreatorCardGamesItemCheck | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'issues': ((value.issues as Array<any>).map(PathMessageToJSON)),
    'conformance': value.conformance,
    'cards': value.cards,
    'starters': value.starters,
  };
}

