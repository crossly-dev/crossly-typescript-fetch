export interface GetWorldPlaceBoardResponseDataVaultMovers {
	bookKey: string;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
	units: number;
	markCents: number;
	change24hBps?: number | null;
}
export function GetWorldPlaceBoardResponseDataVaultMoversFromJSON(json: any): GetWorldPlaceBoardResponseDataVaultMovers {
	return GetWorldPlaceBoardResponseDataVaultMoversFromJSONTyped(json, false);
}
export function GetWorldPlaceBoardResponseDataVaultMoversFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceBoardResponseDataVaultMovers {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'units': json['units'],
		'markCents': json['markCents'],
		'change24hBps': json['change24hBps'] ?? undefined,
	};
}
export function GetWorldPlaceBoardResponseDataVaultMoversToJSON(value?: GetWorldPlaceBoardResponseDataVaultMovers | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'units': value.units,
		'markCents': value.markCents,
		'change24hBps': value.change24hBps,
	};
}
