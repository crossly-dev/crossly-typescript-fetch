export interface CreateCbxAdCreditSpendRequest {
	cents: number;
	externalId: string;
	memo?: string;
}
export function CreateCbxAdCreditSpendRequestFromJSON(json: any): CreateCbxAdCreditSpendRequest {
	return CreateCbxAdCreditSpendRequestFromJSONTyped(json, false);
}
export function CreateCbxAdCreditSpendRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditSpendRequest {
	if (json == null) return json;
	return {
		'cents': json['cents'],
		'externalId': json['externalId'],
		'memo': json['memo'] ?? undefined,
	};
}
export function CreateCbxAdCreditSpendRequestToJSON(value?: CreateCbxAdCreditSpendRequest | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'externalId': value.externalId,
		'memo': value.memo,
	};
}
