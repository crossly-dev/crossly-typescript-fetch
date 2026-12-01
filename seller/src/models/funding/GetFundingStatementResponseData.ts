export interface GetFundingStatementResponseData {
	months: Array<string>;
	statement: any | null;
	line: any | null;
}
export function GetFundingStatementResponseDataFromJSON(json: any): GetFundingStatementResponseData {
	return GetFundingStatementResponseDataFromJSONTyped(json, false);
}
export function GetFundingStatementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingStatementResponseData {
	if (json == null) return json;
	return {
		'months': json['months'],
		'statement': json['statement'],
		'line': json['line'],
	};
}
export function GetFundingStatementResponseDataToJSON(value?: GetFundingStatementResponseData | null): any {
	if (value == null) return value;
	return {
		'months': value.months,
		'statement': value.statement,
		'line': value.line,
	};
}
