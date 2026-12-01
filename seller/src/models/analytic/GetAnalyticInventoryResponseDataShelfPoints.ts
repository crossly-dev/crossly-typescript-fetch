export interface GetAnalyticInventoryResponseDataShelfPoints {
	date: string;
	items: number;
	units: number;
	costCents: number;
	listedValueCents: number;
	marketValueCents?: number | null;
	costKnownShare: number;
	reconstructed: boolean;
}
export function GetAnalyticInventoryResponseDataShelfPointsFromJSON(json: any): GetAnalyticInventoryResponseDataShelfPoints {
	return GetAnalyticInventoryResponseDataShelfPointsFromJSONTyped(json, false);
}
export function GetAnalyticInventoryResponseDataShelfPointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataShelfPoints {
	if (json == null) return json;
	return {
		'date': json['date'],
		'items': json['items'],
		'units': json['units'],
		'costCents': json['costCents'],
		'listedValueCents': json['listedValueCents'],
		'marketValueCents': json['marketValueCents'] ?? undefined,
		'costKnownShare': json['costKnownShare'],
		'reconstructed': json['reconstructed'],
	};
}
export function GetAnalyticInventoryResponseDataShelfPointsToJSON(value?: GetAnalyticInventoryResponseDataShelfPoints | null): any {
	if (value == null) return value;
	return {
		'date': value.date,
		'items': value.items,
		'units': value.units,
		'costCents': value.costCents,
		'listedValueCents': value.listedValueCents,
		'marketValueCents': value.marketValueCents,
		'costKnownShare': value.costKnownShare,
		'reconstructed': value.reconstructed,
	};
}
