export interface GetVaultMarketJointByIdResponseEligible {
	vaultItemId: string;
	name: string;
	imageUrl?: string | null;
	grade?: string | null;
}
export function GetVaultMarketJointByIdResponseEligibleFromJSON(json: any): GetVaultMarketJointByIdResponseEligible {
	return GetVaultMarketJointByIdResponseEligibleFromJSONTyped(json, false);
}
export function GetVaultMarketJointByIdResponseEligibleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponseEligible {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'name': json['name'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'grade': json['grade'] ?? undefined,
	};
}
export function GetVaultMarketJointByIdResponseEligibleToJSON(value?: GetVaultMarketJointByIdResponseEligible | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'grade': value.grade,
	};
}
