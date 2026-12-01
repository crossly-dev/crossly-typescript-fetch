export interface ListVaultMarketShareGiftsItem {
	id: string;
	seriesId: string;
	shares: number;
	status: string;
	message?: string | null;
	venue: string;
	direction?: ListVaultMarketShareGiftsItemDirectionEnum;
	costBasisCents?: number | null;
	expiresAt: string;
	acceptedAt?: string | null;
	settledAt?: string | null;
	note?: string | null;
	createdAt: string;
}
export enum ListVaultMarketShareGiftsItemDirectionEnum {
	Sent = 'sent',
	Received = 'received'
}
export function ListVaultMarketShareGiftsItemFromJSON(json: any): ListVaultMarketShareGiftsItem {
	return ListVaultMarketShareGiftsItemFromJSONTyped(json, false);
}
export function ListVaultMarketShareGiftsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareGiftsItem {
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
export function ListVaultMarketShareGiftsItemToJSON(value?: ListVaultMarketShareGiftsItem | null): any {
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
