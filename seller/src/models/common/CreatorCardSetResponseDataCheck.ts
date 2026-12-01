import { exists, mapValues } from '../../runtime.ts';
import {
  PathMessage,
  PathMessageFromJSON,
  PathMessageFromJSONTyped,
  PathMessageToJSON,
} from './PathMessage.ts';

export interface CreatorCardSetResponseDataCheck {
  ok: boolean;
  issues: Array<PathMessage>;
  /**
   * tcgStaticConformance problems (and bot-game problems when `games` > 0).
   */
  conformance: Array<string>;
  starters: number;
}

export function CreatorCardSetResponseDataCheckFromJSON(json: any): CreatorCardSetResponseDataCheck {
  return CreatorCardSetResponseDataCheckFromJSONTyped(json, false);
}

export function CreatorCardSetResponseDataCheckFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponseDataCheck {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'issues': ((json['issues'] as Array<any>).map(PathMessageFromJSON)),
    'conformance': json['conformance'],
    'starters': json['starters'],
  };
}

export function CreatorCardSetResponseDataCheckToJSON(value?: CreatorCardSetResponseDataCheck | null): any {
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
    'starters': value.starters,
  };
}

