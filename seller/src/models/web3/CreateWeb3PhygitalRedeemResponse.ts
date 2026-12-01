export interface CreateWeb3PhygitalRedeemResponse {
	redemptionId: string;
}
export function CreateWeb3PhygitalRedeemResponseFromJSON(json: any): CreateWeb3PhygitalRedeemResponse {
	return CreateWeb3PhygitalRedeemResponseFromJSONTyped(json, false);
}
export function CreateWeb3PhygitalRedeemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalRedeemResponse {
	if (json == null) return json;
	return {
		'redemptionId': json['redemptionId'],
	};
}
export function CreateWeb3PhygitalRedeemResponseToJSON(value?: CreateWeb3PhygitalRedeemResponse | null): any {
	if (value == null) return value;
	return {
		'redemptionId': value.redemptionId,
	};
}
