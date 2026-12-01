export interface CreateVaultMarketShareSeryGiftRequest {
	to: string;
	shares: number;
	message?: string | null;
	requestId?: any | null;
}
export function CreateVaultMarketShareSeryGiftRequestFromJSON(json: any): CreateVaultMarketShareSeryGiftRequest {
	return CreateVaultMarketShareSeryGiftRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareSeryGiftRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryGiftRequest {
	if (json == null) return json;
	return {
		'to': json['to'],
		'shares': json['shares'],
		'message': json['message'] ?? undefined,
		'requestId': json['requestId'] ?? undefined,
	};
}
export function CreateVaultMarketShareSeryGiftRequestToJSON(value?: CreateVaultMarketShareSeryGiftRequest | null): any {
	if (value == null) return value;
	return {
		'to': value.to,
		'shares': value.shares,
		'message': value.message,
		'requestId': value.requestId,
	};
}
