export interface GetVaultMarketPaperResponsePositions {
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
	bookKey: string;
	units: number;
	reservedUnits: number;
	avgCostCents?: number | null;
	costCents: number;
	markCents?: number | null;
	priced: boolean;
	valueCents: number;
	unrealizedCents: number;
	realizedCents: number;
}
export function GetVaultMarketPaperResponsePositionsFromJSON(json: any): GetVaultMarketPaperResponsePositions {
	return GetVaultMarketPaperResponsePositionsFromJSONTyped(json, false);
}
export function GetVaultMarketPaperResponsePositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPaperResponsePositions {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'bookKey': json['bookKey'],
		'units': json['units'],
		'reservedUnits': json['reservedUnits'],
		'avgCostCents': json['avgCostCents'] ?? undefined,
		'costCents': json['costCents'],
		'markCents': json['markCents'] ?? undefined,
		'priced': json['priced'],
		'valueCents': json['valueCents'],
		'unrealizedCents': json['unrealizedCents'],
		'realizedCents': json['realizedCents'],
	};
}
export function GetVaultMarketPaperResponsePositionsToJSON(value?: GetVaultMarketPaperResponsePositions | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'bookKey': value.bookKey,
		'units': value.units,
		'reservedUnits': value.reservedUnits,
		'avgCostCents': value.avgCostCents,
		'costCents': value.costCents,
		'markCents': value.markCents,
		'priced': value.priced,
		'valueCents': value.valueCents,
		'unrealizedCents': value.unrealizedCents,
		'realizedCents': value.realizedCents,
	};
}
