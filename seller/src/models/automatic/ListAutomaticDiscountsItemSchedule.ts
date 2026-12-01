import { ListAutomaticDiscountsItemScheduleWindows, ListAutomaticDiscountsItemScheduleWindowsFromJSON, ListAutomaticDiscountsItemScheduleWindowsToJSON } from './ListAutomaticDiscountsItemScheduleWindows.ts';
export interface ListAutomaticDiscountsItemSchedule {
	startsAt?: string | null;
	endsAt?: string | null;
	windows: Array<ListAutomaticDiscountsItemScheduleWindows>;
	/** Whose clock the windows read. */
	timeZone: ListAutomaticDiscountsItemScheduleTimeZoneEnum;
	/** The store's IANA zone (the api fills it from the store at save time). */
	storeTimeZone?: string | null;
}
export enum ListAutomaticDiscountsItemScheduleTimeZoneEnum {
	Store = 'store',
	Buyer = 'buyer'
}
export function ListAutomaticDiscountsItemScheduleFromJSON(json: any): ListAutomaticDiscountsItemSchedule {
	return ListAutomaticDiscountsItemScheduleFromJSONTyped(json, false);
}
export function ListAutomaticDiscountsItemScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomaticDiscountsItemSchedule {
	if (json == null) return json;
	return {
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'windows': ((json['windows'] as Array<any>).map(ListAutomaticDiscountsItemScheduleWindowsFromJSON)),
		'timeZone': json['timeZone'],
		'storeTimeZone': json['storeTimeZone'] ?? undefined,
	};
}
export function ListAutomaticDiscountsItemScheduleToJSON(value?: ListAutomaticDiscountsItemSchedule | null): any {
	if (value == null) return value;
	return {
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'windows': ((value.windows as Array<any>).map(ListAutomaticDiscountsItemScheduleWindowsToJSON)),
		'timeZone': value.timeZone,
		'storeTimeZone': value.storeTimeZone,
	};
}
