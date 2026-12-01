export interface GetVaultMarketEntityByIdResponseHalts {
	id: string;
	subaccountId?: string | null;
	reason: string;
	createdBy?: string | null;
	createdAt: string;
}
export function GetVaultMarketEntityByIdResponseHaltsFromJSON(json: any): GetVaultMarketEntityByIdResponseHalts {
	return GetVaultMarketEntityByIdResponseHaltsFromJSONTyped(json, false);
}
export function GetVaultMarketEntityByIdResponseHaltsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityByIdResponseHalts {
	if (json == null) return json;
	return {
		'id': json['id'],
		'subaccountId': json['subaccountId'] ?? undefined,
		'reason': json['reason'],
		'createdBy': json['createdBy'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetVaultMarketEntityByIdResponseHaltsToJSON(value?: GetVaultMarketEntityByIdResponseHalts | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'subaccountId': value.subaccountId,
		'reason': value.reason,
		'createdBy': value.createdBy,
		'createdAt': value.createdAt,
	};
}
