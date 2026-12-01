export interface GetVaultMarketPartnerMeResponsePartnershipBatches {
	id: string;
	units: number;
	labelUrl?: string | null;
	trackingCode?: string | null;
	labelError?: string | null;
	createdAt: string;
}
export function GetVaultMarketPartnerMeResponsePartnershipBatchesFromJSON(json: any): GetVaultMarketPartnerMeResponsePartnershipBatches {
	return GetVaultMarketPartnerMeResponsePartnershipBatchesFromJSONTyped(json, false);
}
export function GetVaultMarketPartnerMeResponsePartnershipBatchesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPartnerMeResponsePartnershipBatches {
	if (json == null) return json;
	return {
		'id': json['id'],
		'units': json['units'],
		'labelUrl': json['labelUrl'] ?? undefined,
		'trackingCode': json['trackingCode'] ?? undefined,
		'labelError': json['labelError'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetVaultMarketPartnerMeResponsePartnershipBatchesToJSON(value?: GetVaultMarketPartnerMeResponsePartnershipBatches | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'units': value.units,
		'labelUrl': value.labelUrl,
		'trackingCode': value.trackingCode,
		'labelError': value.labelError,
		'createdAt': value.createdAt,
	};
}
