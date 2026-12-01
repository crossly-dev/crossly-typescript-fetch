export interface ListBuyerVaultMarketShareGiftsItem {
	id: string;
	seriesId: string;
	shares: number;
	status: string;
	message?: string | null;
	venue: string;
	direction?: ListBuyerVaultMarketShareGiftsItemDirectionEnum;
	costBasisCents?: number | null;
	expiresAt: string;
	acceptedAt?: string | null;
	settledAt?: string | null;
	note?: string | null;
	createdAt: string;
}
export enum ListBuyerVaultMarketShareGiftsItemDirectionEnum {
	Sent = 'sent',
	Received = 'received'
}
export function ListBuyerVaultMarketShareGiftsItemFromJSON(json: any): ListBuyerVaultMarketShareGiftsItem {
	return ListBuyerVaultMarketShareGiftsItemFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketShareGiftsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareGiftsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'seriesId': json['seriesId'],
		'shares': json['shares'],
		'status': json['status'],
		'message': json['message'] ?? undefined,
		'venue': json['venue'],
		'direction': json['direction'] ?? undefined,
		'costBasisCents': json['costBasisCents'] ?? undefined,
		'expiresAt': json['expiresAt'],
		'acceptedAt': json['acceptedAt'] ?? undefined,
		'settledAt': json['settledAt'] ?? undefined,
		'note': json['note'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListBuyerVaultMarketShareGiftsItemToJSON(value?: ListBuyerVaultMarketShareGiftsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'seriesId': value.seriesId,
		'shares': value.shares,
		'status': value.status,
		'message': value.message,
		'venue': value.venue,
		'direction': value.direction,
		'costBasisCents': value.costBasisCents,
		'expiresAt': value.expiresAt,
		'acceptedAt': value.acceptedAt,
		'settledAt': value.settledAt,
		'note': value.note,
		'createdAt': value.createdAt,
	};
}
