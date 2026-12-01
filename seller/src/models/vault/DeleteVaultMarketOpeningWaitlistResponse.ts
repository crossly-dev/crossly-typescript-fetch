export interface DeleteVaultMarketOpeningWaitlistResponse {
	left: boolean;
}
export function DeleteVaultMarketOpeningWaitlistResponseFromJSON(json: any): DeleteVaultMarketOpeningWaitlistResponse {
	return DeleteVaultMarketOpeningWaitlistResponseFromJSONTyped(json, false);
}
export function DeleteVaultMarketOpeningWaitlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteVaultMarketOpeningWaitlistResponse {
	if (json == null) return json;
	return {
		'left': json['left'],
	};
}
export function DeleteVaultMarketOpeningWaitlistResponseToJSON(value?: DeleteVaultMarketOpeningWaitlistResponse | null): any {
	if (value == null) return value;
	return {
		'left': value.left,
	};
}
