export interface GetWorldHallLoanResponseDataEligible {
	vaultItemId: string;
	skuId: string;
	name: string;
	imageUrl?: string | null;
	grade?: string | null;
}
export function GetWorldHallLoanResponseDataEligibleFromJSON(json: any): GetWorldHallLoanResponseDataEligible {
	return GetWorldHallLoanResponseDataEligibleFromJSONTyped(json, false);
}
export function GetWorldHallLoanResponseDataEligibleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallLoanResponseDataEligible {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'skuId': json['skuId'],
		'name': json['name'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'grade': json['grade'] ?? undefined,
	};
}
export function GetWorldHallLoanResponseDataEligibleToJSON(value?: GetWorldHallLoanResponseDataEligible | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'skuId': value.skuId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'grade': value.grade,
	};
}
