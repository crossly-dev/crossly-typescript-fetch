import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerHomeResponseDataSetWallChoices,
  BuyerHomeResponseDataSetWallChoicesFromJSON,
  BuyerHomeResponseDataSetWallChoicesFromJSONTyped,
  BuyerHomeResponseDataSetWallChoicesToJSON,
} from './BuyerHomeResponseDataSetWallChoices.ts';
import {
  BuyerHomeResponseDataSetWallPieces,
  BuyerHomeResponseDataSetWallPiecesFromJSON,
  BuyerHomeResponseDataSetWallPiecesFromJSONTyped,
  BuyerHomeResponseDataSetWallPiecesToJSON,
} from './BuyerHomeResponseDataSetWallPieces.ts';

/**
 * Your most complete set, filling in (set-wall.ts), when a set wall stands here.
 */
export interface BuyerHomeResponseDataSetWall {
  title: string;
  owned: number;
  total: number;
  /**
   * In the set's order.
   */
  pieces: Array<BuyerHomeResponseDataSetWallPieces>;
  /**
   * The set it shows, "category/brand/model": what a choice writes back to the piece.
   */
  key: string;
  /**
   * The owner only: every set they collect, to choose from.
   */
  choices?: Array<BuyerHomeResponseDataSetWallChoices> | null;
}

export function BuyerHomeResponseDataSetWallFromJSON(json: any): BuyerHomeResponseDataSetWall {
  return BuyerHomeResponseDataSetWallFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataSetWallFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataSetWall {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'owned': json['owned'],
    'total': json['total'],
    'pieces': ((json['pieces'] as Array<any>).map(BuyerHomeResponseDataSetWallPiecesFromJSON)),
    'key': json['key'],
    'choices': !exists(json, 'choices') ? undefined : (json['choices'] === null ? null : (json['choices'] as Array<any>).map(BuyerHomeResponseDataSetWallChoicesFromJSON)),
  };
}

export function BuyerHomeResponseDataSetWallToJSON(value?: BuyerHomeResponseDataSetWall | null): any {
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
    'pieces': ((value.pieces as Array<any>).map(BuyerHomeResponseDataSetWallPiecesToJSON)),
    'key': value.key,
    'choices': value.choices === undefined ? undefined : (value.choices === null ? null : (value.choices as Array<any>).map(BuyerHomeResponseDataSetWallChoicesToJSON)),
  };
}

