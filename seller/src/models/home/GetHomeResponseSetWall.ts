import { exists, mapValues } from '../../runtime.ts';
import {
  GetHomeResponseSetWallChoices,
  GetHomeResponseSetWallChoicesFromJSON,
  GetHomeResponseSetWallChoicesFromJSONTyped,
  GetHomeResponseSetWallChoicesToJSON,
} from './GetHomeResponseSetWallChoices.ts';
import {
  GetHomeResponseSetWallPieces,
  GetHomeResponseSetWallPiecesFromJSON,
  GetHomeResponseSetWallPiecesFromJSONTyped,
  GetHomeResponseSetWallPiecesToJSON,
} from './GetHomeResponseSetWallPieces.ts';

/**
 * Your most complete set, filling in (set-wall.ts), when a set wall stands here.
 */
export interface GetHomeResponseSetWall {
  title: string;
  owned: number;
  total: number;
  /**
   * In the set's order.
   */
  pieces: Array<GetHomeResponseSetWallPieces>;
  /**
   * The set it shows, "category/brand/model": what a choice writes back to the piece.
   */
  key: string;
  /**
   * The owner only: every set they collect, to choose from.
   */
  choices?: Array<GetHomeResponseSetWallChoices> | null;
}

export function GetHomeResponseSetWallFromJSON(json: any): GetHomeResponseSetWall {
  return GetHomeResponseSetWallFromJSONTyped(json, false);
}

export function GetHomeResponseSetWallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseSetWall {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'owned': json['owned'],
    'total': json['total'],
    'pieces': ((json['pieces'] as Array<any>).map(GetHomeResponseSetWallPiecesFromJSON)),
    'key': json['key'],
    'choices': !exists(json, 'choices') ? undefined : (json['choices'] === null ? null : (json['choices'] as Array<any>).map(GetHomeResponseSetWallChoicesFromJSON)),
  };
}

export function GetHomeResponseSetWallToJSON(value?: GetHomeResponseSetWall | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'owned': value.owned,
    'total': value.total,
    'pieces': ((value.pieces as Array<any>).map(GetHomeResponseSetWallPiecesToJSON)),
    'key': value.key,
    'choices': value.choices === undefined ? undefined : (value.choices === null ? null : (value.choices as Array<any>).map(GetHomeResponseSetWallChoicesToJSON)),
  };
}

