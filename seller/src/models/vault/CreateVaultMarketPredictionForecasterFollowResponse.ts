export interface CreateVaultMarketPredictionForecasterFollowResponse {
	forecasterId: string;
	following: boolean;
}
export function CreateVaultMarketPredictionForecasterFollowResponseFromJSON(json: any): CreateVaultMarketPredictionForecasterFollowResponse {
	return CreateVaultMarketPredictionForecasterFollowResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionForecasterFollowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionForecasterFollowResponse {
	if (json == null) return json;
	return {
		'forecasterId': json['forecasterId'],
		'following': json['following'],
	};
}
export function CreateVaultMarketPredictionForecasterFollowResponseToJSON(value?: CreateVaultMarketPredictionForecasterFollowResponse | null): any {
	if (value == null) return value;
	return {
		'forecasterId': value.forecasterId,
		'following': value.following,
	};
}
