export interface ListAutomaticDiscountsItemScheduleWindows {
	/** 0 = Sunday … 6 = Saturday. Empty = every day. */
	days: Array<number>;
	startMinute: number;
	endMinute: number;
}
export function ListAutomaticDiscountsItemScheduleWindowsFromJSON(json: any): ListAutomaticDiscountsItemScheduleWindows {
	return ListAutomaticDiscountsItemScheduleWindowsFromJSONTyped(json, false);
}
export function ListAutomaticDiscountsItemScheduleWindowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomaticDiscountsItemScheduleWindows {
	if (json == null) return json;
	return {
		'days': json['days'],
		'startMinute': json['startMinute'],
		'endMinute': json['endMinute'],
	};
}
export function ListAutomaticDiscountsItemScheduleWindowsToJSON(value?: ListAutomaticDiscountsItemScheduleWindows | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'startMinute': value.startMinute,
		'endMinute': value.endMinute,
	};
}
