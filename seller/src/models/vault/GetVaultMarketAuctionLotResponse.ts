import { exists } from '../../runtime.ts';
import { GetMarketMetalSpotHistoryResponseDataPoints, GetMarketMetalSpotHistoryResponseDataPointsFromJSON, GetMarketMetalSpotHistoryResponseDataPointsToJSON } from '../market/GetMarketMetalSpotHistoryResponseDataPoints.ts';
import { GetVaultMarketAuctionLotResponseEvent, GetVaultMarketAuctionLotResponseEventFromJSON, GetVaultMarketAuctionLotResponseEventToJSON } from './GetVaultMarketAuctionLotResponseEvent.ts';
import { GetVaultMarketAuctionLotResponseMe, GetVaultMarketAuctionLotResponseMeFromJSON, GetVaultMarketAuctionLotResponseMeToJSON } from './GetVaultMarketAuctionLotResponseMe.ts';
export interface GetVaultMarketAuctionLotResponse {
	id: string;
	lotNumber: number;
	status: string;
	outcome?: string | null;
	event?: GetVaultMarketAuctionLotResponseEvent | null;
	vaultItemId: string;
	title?: string | null;
	imageUrl?: string | null;
	bookKey: string;
	markCents?: number | null;
	startCents: number;
	hasReserve: boolean;
	reserveMet: boolean;
	priceCents?: number | null;
	bidCount: number;
	bidders: number;
	minNextBidCents: number;
	endsAt: string;
	featuredStreamId?: string | null;
	history: Array<GetMarketMetalSpotHistoryResponseDataPoints>;
	me?: GetVaultMarketAuctionLotResponseMe | null;
}
export function GetVaultMarketAuctionLotResponseFromJSON(json: any): GetVaultMarketAuctionLotResponse {
	return GetVaultMarketAuctionLotResponseFromJSONTyped(json, false);
}
export function GetVaultMarketAuctionLotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAuctionLotResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'lotNumber': json['lotNumber'],
		'status': json['status'],
		'outcome': json['outcome'] ?? undefined,
		'event': !exists(json, 'event') ? undefined : GetVaultMarketAuctionLotResponseEventFromJSON(json['event']),
		'vaultItemId': json['vaultItemId'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'bookKey': json['bookKey'],
		'markCents': json['markCents'] ?? undefined,
		'startCents': json['startCents'],
		'hasReserve': json['hasReserve'],
		'reserveMet': json['reserveMet'],
		'priceCents': json['priceCents'] ?? undefined,
		'bidCount': json['bidCount'],
		'bidders': json['bidders'],
		'minNextBidCents': json['minNextBidCents'],
		'endsAt': json['endsAt'],
		'featuredStreamId': json['featuredStreamId'] ?? undefined,
		'history': ((json['history'] as Array<any>).map(GetMarketMetalSpotHistoryResponseDataPointsFromJSON)),
		'me': !exists(json, 'me') ? undefined : GetVaultMarketAuctionLotResponseMeFromJSON(json['me']),
	};
}
export function GetVaultMarketAuctionLotResponseToJSON(value?: GetVaultMarketAuctionLotResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'lotNumber': value.lotNumber,
		'status': value.status,
		'outcome': value.outcome,
		'event': GetVaultMarketAuctionLotResponseEventToJSON(value.event),
		'vaultItemId': value.vaultItemId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'bookKey': value.bookKey,
		'markCents': value.markCents,
		'startCents': value.startCents,
		'hasReserve': value.hasReserve,
		'reserveMet': value.reserveMet,
		'priceCents': value.priceCents,
		'bidCount': value.bidCount,
		'bidders': value.bidders,
		'minNextBidCents': value.minNextBidCents,
		'endsAt': value.endsAt,
		'featuredStreamId': value.featuredStreamId,
		'history': ((value.history as Array<any>).map(GetMarketMetalSpotHistoryResponseDataPointsToJSON)),
		'me': GetVaultMarketAuctionLotResponseMeToJSON(value.me),
	};
}
