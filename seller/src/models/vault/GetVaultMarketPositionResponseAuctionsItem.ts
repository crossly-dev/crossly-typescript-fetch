import { exists } from '../../runtime.ts';
export interface GetVaultMarketPositionResponseAuctionsItem {
	id: string;
	status: string;
	kind: GetVaultMarketPositionResponseAuctionsItemKindEnum;
	endsAt: Date;
	reason: string;
	startedAt: Date;
	priceCents: any | null;
	checkedAt?: Date | null;
	tradeId?: string | null;
	bidId?: string | null;
	askId?: string | null;
	vaultItemId?: string | null;
	positionId: string;
	markCents: any | null;
	settledAt?: Date | null;
}
export enum GetVaultMarketPositionResponseAuctionsItemKindEnum {
	BuyIn = 'buy_in',
	SellOff = 'sell_off'
}
export function GetVaultMarketPositionResponseAuctionsItemFromJSON(json: any): GetVaultMarketPositionResponseAuctionsItem {
	return GetVaultMarketPositionResponseAuctionsItemFromJSONTyped(json, false);
}
export function GetVaultMarketPositionResponseAuctionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPositionResponseAuctionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'kind': json['kind'],
		'endsAt': (new Date(json['endsAt'])),
		'reason': json['reason'],
		'startedAt': (new Date(json['startedAt'])),
		'priceCents': json['priceCents'],
		'checkedAt': !exists(json, 'checkedAt') ? undefined : (json['checkedAt'] === null ? null : new Date(json['checkedAt'])),
		'tradeId': json['tradeId'] ?? undefined,
		'bidId': json['bidId'] ?? undefined,
		'askId': json['askId'] ?? undefined,
		'vaultItemId': json['vaultItemId'] ?? undefined,
		'positionId': json['positionId'],
		'markCents': json['markCents'],
		'settledAt': !exists(json, 'settledAt') ? undefined : (json['settledAt'] === null ? null : new Date(json['settledAt'])),
	};
}
export function GetVaultMarketPositionResponseAuctionsItemToJSON(value?: GetVaultMarketPositionResponseAuctionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'kind': value.kind,
		'endsAt': (value.endsAt.toISOString()),
		'reason': value.reason,
		'startedAt': (value.startedAt.toISOString()),
		'priceCents': value.priceCents,
		'checkedAt': value.checkedAt === undefined ? undefined : (value.checkedAt === null ? null : value.checkedAt.toISOString()),
		'tradeId': value.tradeId,
		'bidId': value.bidId,
		'askId': value.askId,
		'vaultItemId': value.vaultItemId,
		'positionId': value.positionId,
		'markCents': value.markCents,
		'settledAt': value.settledAt === undefined ? undefined : (value.settledAt === null ? null : value.settledAt.toISOString()),
	};
}
