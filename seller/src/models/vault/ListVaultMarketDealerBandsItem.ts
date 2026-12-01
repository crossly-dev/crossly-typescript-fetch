export interface ListVaultMarketDealerBandsItem {
	id: string;
	bookKey: string;
	bandBps: number;
	units: number;
	maxPriceCents: number;
	funding: string;
	orderId?: string | null;
	active: boolean;
	state: string;
	stateReason?: string | null;
	checkedAt?: string | null;
}
export function ListVaultMarketDealerBandsItemFromJSON(json: any): ListVaultMarketDealerBandsItem {
	return ListVaultMarketDealerBandsItemFromJSONTyped(json, false);
}
export function ListVaultMarketDealerBandsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerBandsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'bookKey': json['bookKey'],
		'bandBps': json['bandBps'],
		'units': json['units'],
		'maxPriceCents': json['maxPriceCents'],
		'funding': json['funding'],
		'orderId': json['orderId'] ?? undefined,
		'active': json['active'],
		'state': json['state'],
		'stateReason': json['stateReason'] ?? undefined,
		'checkedAt': json['checkedAt'] ?? undefined,
	};
}
export function ListVaultMarketDealerBandsItemToJSON(value?: ListVaultMarketDealerBandsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'bookKey': value.bookKey,
		'bandBps': value.bandBps,
		'units': value.units,
		'maxPriceCents': value.maxPriceCents,
		'funding': value.funding,
		'orderId': value.orderId,
		'active': value.active,
		'state': value.state,
		'stateReason': value.stateReason,
		'checkedAt': value.checkedAt,
	};
}
