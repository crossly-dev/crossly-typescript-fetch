export interface GetVaultMarketHallLoanResponseReputation {
	exhibitionsFinished: number;
	pointsEach: number;
}
export function GetVaultMarketHallLoanResponseReputationFromJSON(json: any): GetVaultMarketHallLoanResponseReputation {
	return GetVaultMarketHallLoanResponseReputationFromJSONTyped(json, false);
}
export function GetVaultMarketHallLoanResponseReputationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHallLoanResponseReputation {
	if (json == null) return json;
	return {
		'exhibitionsFinished': json['exhibitionsFinished'],
		'pointsEach': json['pointsEach'],
	};
}
export function GetVaultMarketHallLoanResponseReputationToJSON(value?: GetVaultMarketHallLoanResponseReputation | null): any {
	if (value == null) return value;
	return {
		'exhibitionsFinished': value.exhibitionsFinished,
		'pointsEach': value.pointsEach,
	};
}
