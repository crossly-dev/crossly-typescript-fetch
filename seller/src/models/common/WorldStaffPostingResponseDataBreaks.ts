export interface WorldStaffPostingResponseDataBreaks {
	everyMinutes: number;
	minutes: number;
	paid: boolean;
}
export function WorldStaffPostingResponseDataBreaksFromJSON(json: any): WorldStaffPostingResponseDataBreaks {
	return WorldStaffPostingResponseDataBreaksFromJSONTyped(json, false);
}
export function WorldStaffPostingResponseDataBreaksFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldStaffPostingResponseDataBreaks {
	if (json == null) return json;
	return {
		'everyMinutes': json['everyMinutes'],
		'minutes': json['minutes'],
		'paid': json['paid'],
	};
}
export function WorldStaffPostingResponseDataBreaksToJSON(value?: WorldStaffPostingResponseDataBreaks | null): any {
	if (value == null) return value;
	return {
		'everyMinutes': value.everyMinutes,
		'minutes': value.minutes,
		'paid': value.paid,
	};
}
