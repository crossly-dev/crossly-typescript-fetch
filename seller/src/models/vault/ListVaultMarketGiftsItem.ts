export interface ListVaultMarketGiftsItem {
	id: string;
	direction: ListVaultMarketGiftsItemDirectionEnum;
	status: string;
	vaultItemId: string;
	title?: string | null;
	imageUrl?: string | null;
	markCents?: number | null;
	note?: string | null;
	expiresAt?: string | null;
	decidedAt?: string | null;
	createdAt: string;
}
export enum ListVaultMarketGiftsItemDirectionEnum {
	Sent = 'sent',
	Received = 'received'
}
export function ListVaultMarketGiftsItemFromJSON(json: any): ListVaultMarketGiftsItem {
	return ListVaultMarketGiftsItemFromJSONTyped(json, false);
}
export function ListVaultMarketGiftsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGiftsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'direction': json['direction'],
		'status': json['status'],
		'vaultItemId': json['vaultItemId'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'markCents': json['markCents'] ?? undefined,
		'note': json['note'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'decidedAt': json['decidedAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListVaultMarketGiftsItemToJSON(value?: ListVaultMarketGiftsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'direction': value.direction,
		'status': value.status,
		'vaultItemId': value.vaultItemId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'markCents': value.markCents,
		'note': value.note,
		'expiresAt': value.expiresAt,
		'decidedAt': value.decidedAt,
		'createdAt': value.createdAt,
	};
}
