import { exists } from '../../runtime.ts';
import { GetWorldExperiencePlaceCollabOpResponseDataFramesBy, GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSON, GetWorldExperiencePlaceCollabOpResponseDataFramesByToJSON } from './GetWorldExperiencePlaceCollabOpResponseDataFramesBy.ts';
import { ListWorldPlaceTradeTablesItemCash, ListWorldPlaceTradeTablesItemCashFromJSON, ListWorldPlaceTradeTablesItemCashToJSON } from './ListWorldPlaceTradeTablesItemCash.ts';
import { ListWorldPlaceTradeTablesItemLine, ListWorldPlaceTradeTablesItemLineFromJSON, ListWorldPlaceTradeTablesItemLineToJSON } from './ListWorldPlaceTradeTablesItemLine.ts';
import { ListWorldPlaceTradeTablesItemMat, ListWorldPlaceTradeTablesItemMatFromJSON, ListWorldPlaceTradeTablesItemMatToJSON } from './ListWorldPlaceTradeTablesItemMat.ts';
import { ListWorldPlaceTradeTablesItemShook, ListWorldPlaceTradeTablesItemShookFromJSON, ListWorldPlaceTradeTablesItemShookToJSON } from './ListWorldPlaceTradeTablesItemShook.ts';
import { ListWorldPlaceTradeTablesItemTotals, ListWorldPlaceTradeTablesItemTotalsFromJSON, ListWorldPlaceTradeTablesItemTotalsToJSON } from './ListWorldPlaceTradeTablesItemTotals.ts';
import { UserIdName, UserIdNameFromJSON, UserIdNameToJSON } from '../common/UserIdName.ts';
export interface ListWorldPlaceTradeTablesItem {
	visitor?: GetWorldExperiencePlaceCollabOpResponseDataFramesBy | null;
	totals: ListWorldPlaceTradeTablesItemTotals;
	you?: ListWorldPlaceTradeTablesItemYouEnum;
	line: ListWorldPlaceTradeTablesItemLine;
	id: string;
	/** The seller's trade post this table trades on. */
	postId: string;
	/** Where the table stands (a place slug, e.g. trade-floor). */
	place: string;
	seller: UserIdName;
	mat: ListWorldPlaceTradeTablesItemMat;
	cash: ListWorldPlaceTradeTablesItemCash;
	shook: ListWorldPlaceTradeTablesItemShook;
	/** open: dealing at the mat · done: shaken, a trade exists · closed: the seller left. */
	status: ListWorldPlaceTradeTablesItemStatusEnum;
	tradeId?: string | null;
	/** Bumped on every change, so a client can drop a stale echo. */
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
	if (json == null) return json;
	return {
		'visitor': !exists(json, 'visitor') ? undefined : GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSON(json['visitor']),
		'totals': ListWorldPlaceTradeTablesItemTotalsFromJSON(json['totals']),
		'you': json['you'] ?? undefined,
		'line': ListWorldPlaceTradeTablesItemLineFromJSON(json['line']),
		'id': json['id'],
		'postId': json['postId'],
		'place': json['place'],
		'seller': UserIdNameFromJSON(json['seller']),
		'mat': ListWorldPlaceTradeTablesItemMatFromJSON(json['mat']),
		'cash': ListWorldPlaceTradeTablesItemCashFromJSON(json['cash']),
		'shook': ListWorldPlaceTradeTablesItemShookFromJSON(json['shook']),
		'status': json['status'],
		'tradeId': json['tradeId'] ?? undefined,
		'version': json['version'],
	};
}
export function ListWorldPlaceTradeTablesItemToJSON(value?: ListWorldPlaceTradeTablesItem | null): any {
	if (value == null) return value;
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
