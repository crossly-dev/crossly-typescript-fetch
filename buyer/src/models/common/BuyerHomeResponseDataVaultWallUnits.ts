export interface BuyerHomeResponseDataVaultWallUnits {
	title: string;
	/** The variant / grade line ("Size 10 - PSA 10"), or null. */
	label?: string | null;
	imageUrl?: string | null;
	units: number;
	/** The book key, for a click through to its market (/trading/<bookKey>). */
	bookKey?: string | null;
	/** One unit's mark, cents -- only when the viewer may see values (else absent). */
	markCents?: number | null;
}
export function BuyerHomeResponseDataVaultWallUnitsFromJSON(json: any): BuyerHomeResponseDataVaultWallUnits {
	return BuyerHomeResponseDataVaultWallUnitsFromJSONTyped(json, false);
}
export function BuyerHomeResponseDataVaultWallUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataVaultWallUnits {
	if (json == null) return json;
	return {
		'title': json['title'],
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'units': json['units'],
		'bookKey': json['bookKey'] ?? undefined,
		'markCents': json['markCents'] ?? undefined,
	};
}
export function BuyerHomeResponseDataVaultWallUnitsToJSON(value?: BuyerHomeResponseDataVaultWallUnits | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'units': value.units,
		'bookKey': value.bookKey,
		'markCents': value.markCents,
	};
}
