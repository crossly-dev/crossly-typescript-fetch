export interface GetVaultMarketTodResponseUnits {
	designatedTo?: string | null;
	plannedFor?: string | null;
	vaultItemId: string;
	name: string;
	imageUrl?: string | null;
	grade?: string | null;
	status: string;
	markCents?: number | null;
	valueCents: number;
}
export function GetVaultMarketTodResponseUnitsFromJSON(json: any): GetVaultMarketTodResponseUnits {
	return GetVaultMarketTodResponseUnitsFromJSONTyped(json, false);
}
export function GetVaultMarketTodResponseUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTodResponseUnits {
	if (json == null) return json;
	return {
		'designatedTo': json['designatedTo'] ?? undefined,
		'plannedFor': json['plannedFor'] ?? undefined,
		'vaultItemId': json['vaultItemId'],
		'name': json['name'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'grade': json['grade'] ?? undefined,
		'status': json['status'],
		'markCents': json['markCents'] ?? undefined,
		'valueCents': json['valueCents'],
	};
}
export function GetVaultMarketTodResponseUnitsToJSON(value?: GetVaultMarketTodResponseUnits | null): any {
	if (value == null) return value;
	return {
		'designatedTo': value.designatedTo,
		'plannedFor': value.plannedFor,
		'vaultItemId': value.vaultItemId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'grade': value.grade,
		'status': value.status,
		'markCents': value.markCents,
		'valueCents': value.valueCents,
	};
}
