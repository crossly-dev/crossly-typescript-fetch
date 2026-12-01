export interface GetVaultMarketHomeUnitResponseUnits {
	vaultItemId: string;
	title: string;
	grade?: string | null;
	imageUrl?: string | null;
	/** The unit's market (a book key), or null for an uncatalogued variant. */
	bookKey?: string | null;
	/** It stands in your home now. */
	inHome: boolean;
	/** Visitors may see it (only ever true while it is in your home). */
	visitors: boolean;
}
export function GetVaultMarketHomeUnitResponseUnitsFromJSON(json: any): GetVaultMarketHomeUnitResponseUnits {
	return GetVaultMarketHomeUnitResponseUnitsFromJSONTyped(json, false);
}
export function GetVaultMarketHomeUnitResponseUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHomeUnitResponseUnits {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'title': json['title'],
		'grade': json['grade'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'bookKey': json['bookKey'] ?? undefined,
		'inHome': json['inHome'],
		'visitors': json['visitors'],
	};
}
export function GetVaultMarketHomeUnitResponseUnitsToJSON(value?: GetVaultMarketHomeUnitResponseUnits | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'title': value.title,
		'grade': value.grade,
		'imageUrl': value.imageUrl,
		'bookKey': value.bookKey,
		'inHome': value.inHome,
		'visitors': value.visitors,
	};
}
