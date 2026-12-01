export interface GetGameEventSummaryResponseDataOneOfRules {
	days: number;
	timeLimitMinutes?: number | null;
	hints: boolean;
	winners: number;
	ordered: boolean;
}
export function GetGameEventSummaryResponseDataOneOfRulesFromJSON(json: any): GetGameEventSummaryResponseDataOneOfRules {
	return GetGameEventSummaryResponseDataOneOfRulesFromJSONTyped(json, false);
}
export function GetGameEventSummaryResponseDataOneOfRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameEventSummaryResponseDataOneOfRules {
	if (json == null) return json;
	return {
		'days': json['days'],
		'timeLimitMinutes': json['timeLimitMinutes'] ?? undefined,
		'hints': json['hints'],
		'winners': json['winners'],
		'ordered': json['ordered'],
	};
}
export function GetGameEventSummaryResponseDataOneOfRulesToJSON(value?: GetGameEventSummaryResponseDataOneOfRules | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'timeLimitMinutes': value.timeLimitMinutes,
		'hints': value.hints,
		'winners': value.winners,
		'ordered': value.ordered,
	};
}
