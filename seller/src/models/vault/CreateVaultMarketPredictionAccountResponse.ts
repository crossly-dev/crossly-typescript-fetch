export interface CreateVaultMarketPredictionAccountResponse {
	venue: CreateVaultMarketPredictionAccountResponseVenueEnum;
	status: string;
	opened: boolean;
}
export enum CreateVaultMarketPredictionAccountResponseVenueEnum {
	Self = 'self',
	Partner = 'partner'
}
export function CreateVaultMarketPredictionAccountResponseFromJSON(json: any): CreateVaultMarketPredictionAccountResponse {
	return CreateVaultMarketPredictionAccountResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionAccountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionAccountResponse {
	if (json == null) return json;
	return {
		'venue': json['venue'],
		'status': json['status'],
		'opened': json['opened'],
	};
}
export function CreateVaultMarketPredictionAccountResponseToJSON(value?: CreateVaultMarketPredictionAccountResponse | null): any {
	if (value == null) return value;
	return {
		'venue': value.venue,
		'status': value.status,
		'opened': value.opened,
	};
}
