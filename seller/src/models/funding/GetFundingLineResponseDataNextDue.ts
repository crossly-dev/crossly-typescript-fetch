export interface GetFundingLineResponseDataNextDue {
	dueAt: string;
	cents: number;
}
export function GetFundingLineResponseDataNextDueFromJSON(json: any): GetFundingLineResponseDataNextDue {
	return GetFundingLineResponseDataNextDueFromJSONTyped(json, false);
}
export function GetFundingLineResponseDataNextDueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingLineResponseDataNextDue {
	if (json == null) return json;
	return {
		'dueAt': json['dueAt'],
		'cents': json['cents'],
	};
}
export function GetFundingLineResponseDataNextDueToJSON(value?: GetFundingLineResponseDataNextDue | null): any {
	if (value == null) return value;
	return {
		'dueAt': value.dueAt,
		'cents': value.cents,
	};
}
