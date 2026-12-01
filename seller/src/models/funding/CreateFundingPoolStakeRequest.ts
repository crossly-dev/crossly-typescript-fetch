export interface CreateFundingPoolStakeRequest {
	baseUnits: string;
	acceptedDisclosure: boolean;
	idempotencyKey: string;
	lockupDays?: any | null;
}
export function CreateFundingPoolStakeRequestFromJSON(json: any): CreateFundingPoolStakeRequest {
	return CreateFundingPoolStakeRequestFromJSONTyped(json, false);
}
export function CreateFundingPoolStakeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPoolStakeRequest {
	if (json == null) return json;
	return {
		'baseUnits': json['baseUnits'],
		'acceptedDisclosure': json['acceptedDisclosure'],
		'idempotencyKey': json['idempotencyKey'],
		'lockupDays': json['lockupDays'] ?? undefined,
	};
}
export function CreateFundingPoolStakeRequestToJSON(value?: CreateFundingPoolStakeRequest | null): any {
	if (value == null) return value;
	return {
		'baseUnits': value.baseUnits,
		'acceptedDisclosure': value.acceptedDisclosure,
		'idempotencyKey': value.idempotencyKey,
		'lockupDays': value.lockupDays,
	};
}
