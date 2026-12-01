import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceCollabOpResponseDataFramesBy,
  GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSON,
  GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSONTyped,
  GetWorldExperiencePlaceCollabOpResponseDataFramesByToJSON,
} from './GetWorldExperiencePlaceCollabOpResponseDataFramesBy.ts';
import {
  ListWorldPlaceTradeTablesItemCash,
  ListWorldPlaceTradeTablesItemCashFromJSON,
  ListWorldPlaceTradeTablesItemCashFromJSONTyped,
  ListWorldPlaceTradeTablesItemCashToJSON,
} from './ListWorldPlaceTradeTablesItemCash.ts';
import {
  ListWorldPlaceTradeTablesItemLine,
  ListWorldPlaceTradeTablesItemLineFromJSON,
  ListWorldPlaceTradeTablesItemLineFromJSONTyped,
  ListWorldPlaceTradeTablesItemLineToJSON,
} from './ListWorldPlaceTradeTablesItemLine.ts';
import {
  ListWorldPlaceTradeTablesItemMat,
  ListWorldPlaceTradeTablesItemMatFromJSON,
  ListWorldPlaceTradeTablesItemMatFromJSONTyped,
  ListWorldPlaceTradeTablesItemMatToJSON,
} from './ListWorldPlaceTradeTablesItemMat.ts';
import {
  ListWorldPlaceTradeTablesItemShook,
  ListWorldPlaceTradeTablesItemShookFromJSON,
  ListWorldPlaceTradeTablesItemShookFromJSONTyped,
  ListWorldPlaceTradeTablesItemShookToJSON,
} from './ListWorldPlaceTradeTablesItemShook.ts';
import {
  ListWorldPlaceTradeTablesItemTotals,
  ListWorldPlaceTradeTablesItemTotalsFromJSON,
  ListWorldPlaceTradeTablesItemTotalsFromJSONTyped,
  ListWorldPlaceTradeTablesItemTotalsToJSON,
} from './ListWorldPlaceTradeTablesItemTotals.ts';
import {
  UserIdName,
  UserIdNameFromJSON,
  UserIdNameFromJSONTyped,
  UserIdNameToJSON,
} from '../common/UserIdName.ts';

export interface ListWorldPlaceTradeTablesItem {
  visitor?: GetWorldExperiencePlaceCollabOpResponseDataFramesBy | null;
  totals: ListWorldPlaceTradeTablesItemTotals;
  you?: ListWorldPlaceTradeTablesItemYouEnum;
  line: ListWorldPlaceTradeTablesItemLine;
  id: string;
  /**
   * The seller's trade post this table trades on.
   */
  postId: string;
  /**
   * Where the table stands (a place slug, e.g. trade-floor).
   */
  place: string;
  seller: UserIdName;
  mat: ListWorldPlaceTradeTablesItemMat;
  cash: ListWorldPlaceTradeTablesItemCash;
  shook: ListWorldPlaceTradeTablesItemShook;
  /**
   * open: dealing at the mat · done: shaken, a trade exists · closed: the seller left.
   */
  status: ListWorldPlaceTradeTablesItemStatusEnum;
  tradeId?: string | null;
  /**
   * Bumped on every change, so a client can drop a stale echo.
   */
  version: number;
}

export enum ListWorldPlaceTradeTablesItemYouEnum {
  Seller = 'seller',
  Visitor = 'visitor'
}/**
*/
export enum ListWorldPlaceTradeTablesItemStatusEnum {
  Open = 'open',
  Done = 'done',
  Closed = 'closed'
}

export function ListWorldPlaceTradeTablesItemFromJSON(json: any): ListWorldPlaceTradeTablesItem {
  return ListWorldPlaceTradeTablesItemFromJSONTyped(json, false);
}

export function ListWorldPlaceTradeTablesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceTradeTablesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'visitor': !exists(json, 'visitor') ? undefined : GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSON(json['visitor']),
    'totals': ListWorldPlaceTradeTablesItemTotalsFromJSON(json['totals']),
    'you': !exists(json, 'you') ? undefined : json['you'],
    'line': ListWorldPlaceTradeTablesItemLineFromJSON(json['line']),
    'id': json['id'],
    'postId': json['postId'],
    'place': json['place'],
    'seller': UserIdNameFromJSON(json['seller']),
    'mat': ListWorldPlaceTradeTablesItemMatFromJSON(json['mat']),
    'cash': ListWorldPlaceTradeTablesItemCashFromJSON(json['cash']),
    'shook': ListWorldPlaceTradeTablesItemShookFromJSON(json['shook']),
    'status': json['status'],
    'tradeId': !exists(json, 'tradeId') ? undefined : json['tradeId'],
    'version': json['version'],
  };
}

export function ListWorldPlaceTradeTablesItemToJSON(value?: ListWorldPlaceTradeTablesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'visitor': GetWorldExperiencePlaceCollabOpResponseDataFramesByToJSON(value.visitor),
    'totals': ListWorldPlaceTradeTablesItemTotalsToJSON(value.totals),
    'you': value.you,
    'line': ListWorldPlaceTradeTablesItemLineToJSON(value.line),
    'id': value.id,
    'postId': value.postId,
    'place': value.place,
    'seller': UserIdNameToJSON(value.seller),
    'mat': ListWorldPlaceTradeTablesItemMatToJSON(value.mat),
    'cash': ListWorldPlaceTradeTablesItemCashToJSON(value.cash),
    'shook': ListWorldPlaceTradeTablesItemShookToJSON(value.shook),
    'status': value.status,
    'tradeId': value.tradeId,
    'version': value.version,
  };
}

