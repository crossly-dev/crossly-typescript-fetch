export interface ListDiscountCodesItemRulesSchedule {
	startsAt?: string | null;
	endsAt?: string | null;
	windows: Array<{ [key: string]: any; }>;
	/** Whose clock the windows read. */
	timeZone: ListDiscountCodesItemRulesScheduleTimeZoneEnum;
	/** The store's IANA zone (the api fills it from the store at save time). */
	storeTimeZone?: string | null;
}
export enum ListDiscountCodesItemRulesScheduleTimeZoneEnum {
	Store = 'store',
	Buyer = 'buyer'
}
export function ListDiscountCodesItemRulesScheduleFromJSON(json: any): ListDiscountCodesItemRulesSchedule {
	return ListDiscountCodesItemRulesScheduleFromJSONTyped(json, false);
}
export function ListDiscountCodesItemRulesScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRulesSchedule {
	if (json == null) return json;
	return {
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'windows': json['windows'],
		'timeZone': json['timeZone'],
		'storeTimeZone': json['storeTimeZone'] ?? undefined,
	};
}
export function ListDiscountCodesItemRulesScheduleToJSON(value?: ListDiscountCodesItemRulesSchedule | null): any {
	if (value == null) return value;
	return {
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'windows': value.windows,
		'timeZone': value.timeZone,
		'storeTimeZone': value.storeTimeZone,
	};
}
