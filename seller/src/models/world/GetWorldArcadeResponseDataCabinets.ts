import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldArcadeResponseDataCabinetsPiece,
  GetWorldArcadeResponseDataCabinetsPieceFromJSON,
  GetWorldArcadeResponseDataCabinetsPieceFromJSONTyped,
  GetWorldArcadeResponseDataCabinetsPieceToJSON,
} from './GetWorldArcadeResponseDataCabinetsPiece.ts';

export interface GetWorldArcadeResponseDataCabinets {
  slot: number;
  /**
   * The cabinet body's spot (its back to the wall).
   */
  position: Array<number>;
  rotationY: number;
  host: GetWorldArcadeResponseDataCabinetsHostEnum;
  /**
   * `arcade_cabinet`, `price_guess`, `connect_four`..., `c_<handle>` for a creator's game, '' when empty.
   */
  game: string;
  /**
   * On its screen and the wall: ASCII, at most 22 characters.
   */
  title: string;
  /**
   * One line for the HUD card.
   */
  blurb: string;
  piece?: GetWorldArcadeResponseDataCabinetsPiece | null;
  /**
   * True when the piece IS the cabinet (Light Chase): no body is drawn for this slot.
   */
  pieceIsCabinet: boolean;
  record?: GetWorldArcadeResponseDataCabinetsRecordEnum;
  /**
   * A creator's game: the directory id and thumbnail, the leaderboard order.
   */
  packageId?: string | null;
  thumbnail?: string | null;
  scoreOrder?: GetWorldArcadeResponseDataCabinetsScoreOrderEnum;
  players: string;
  /**
   * Index into ARCADE_NEON: the screen's accent.
   */
  accent: number;
}

export enum GetWorldArcadeResponseDataCabinetsHostEnum {
  PriceGuess = 'price_guess',
  Piece = 'piece',
  Empty = 'empty'
}/**
*/
export enum GetWorldArcadeResponseDataCabinetsRecordEnum {
  LightChase = 'light_chase',
  Basketball = 'basketball',
  Trivia = 'trivia',
  Claw = 'claw'
}/**
*/
export enum GetWorldArcadeResponseDataCabinetsScoreOrderEnum {
  Asc = 'asc',
  Desc = 'desc'
}

export function GetWorldArcadeResponseDataCabinetsFromJSON(json: any): GetWorldArcadeResponseDataCabinets {
  return GetWorldArcadeResponseDataCabinetsFromJSONTyped(json, false);
}

export function GetWorldArcadeResponseDataCabinetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldArcadeResponseDataCabinets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slot': json['slot'],
    'position': json['position'],
    'rotationY': json['rotationY'],
    'host': json['host'],
    'game': json['game'],
    'title': json['title'],
    'blurb': json['blurb'],
    'piece': !exists(json, 'piece') ? undefined : GetWorldArcadeResponseDataCabinetsPieceFromJSON(json['piece']),
    'pieceIsCabinet': json['pieceIsCabinet'],
    'record': !exists(json, 'record') ? undefined : json['record'],
    'packageId': !exists(json, 'packageId') ? undefined : json['packageId'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'scoreOrder': !exists(json, 'scoreOrder') ? undefined : json['scoreOrder'],
    'players': json['players'],
    'accent': json['accent'],
  };
}

export function GetWorldArcadeResponseDataCabinetsToJSON(value?: GetWorldArcadeResponseDataCabinets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slot': value.slot,
    'position': value.position,
    'rotationY': value.rotationY,
    'host': value.host,
    'game': value.game,
    'title': value.title,
    'blurb': value.blurb,
    'piece': GetWorldArcadeResponseDataCabinetsPieceToJSON(value.piece),
    'pieceIsCabinet': value.pieceIsCabinet,
    'record': value.record,
    'packageId': value.packageId,
    'thumbnail': value.thumbnail,
    'scoreOrder': value.scoreOrder,
    'players': value.players,
    'accent': value.accent,
  };
}

