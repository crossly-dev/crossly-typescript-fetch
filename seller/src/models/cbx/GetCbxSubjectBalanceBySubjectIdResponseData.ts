export interface GetCbxSubjectBalanceBySubjectIdResponseData {
	grantedBaseUnits: string;
	fundingRestrictedBaseUnits: string;
	earnedBaseUnits: string;
	stakedBaseUnits: string;
	earnedAvailableBaseUnits: string;
	connectedAvailableBaseUnits: string;
	totalSpendableBaseUnits: string;
}
export function GetCbxSubjectBalanceBySubjectIdResponseDataFromJSON(json: any): GetCbxSubjectBalanceBySubjectIdResponseData {
	return GetCbxSubjectBalanceBySubjectIdResponseDataFromJSONTyped(json, false);
}
export function GetCbxSubjectBalanceBySubjectIdResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectBalanceBySubjectIdResponseData {
	if (json == null) return json;
	return {
		'grantedBaseUnits': json['grantedBaseUnits'],
		'fundingRestrictedBaseUnits': json['fundingRestrictedBaseUnits'],
		'earnedBaseUnits': json['earnedBaseUnits'],
		'stakedBaseUnits': json['stakedBaseUnits'],
		'earnedAvailableBaseUnits': json['earnedAvailableBaseUnits'],
		'connectedAvailableBaseUnits': json['connectedAvailableBaseUnits'],
		'totalSpendableBaseUnits': json['totalSpendableBaseUnits'],
	};
}
export function GetCbxSubjectBalanceBySubjectIdResponseDataToJSON(value?: GetCbxSubjectBalanceBySubjectIdResponseData | null): any {
	if (value == null) return value;
	return {
		'grantedBaseUnits': value.grantedBaseUnits,
		'fundingRestrictedBaseUnits': value.fundingRestrictedBaseUnits,
		'earnedBaseUnits': value.earnedBaseUnits,
		'stakedBaseUnits': value.stakedBaseUnits,
		'earnedAvailableBaseUnits': value.earnedAvailableBaseUnits,
		'connectedAvailableBaseUnits': value.connectedAvailableBaseUnits,
		'totalSpendableBaseUnits': value.totalSpendableBaseUnits,
	};
}
