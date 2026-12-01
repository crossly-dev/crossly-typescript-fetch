export interface CreateDiscountCodeRequestRulesSchedule {
	startsAt?: string | null;
	endsAt?: string | null;
	windows?: Array<{ [key: string]: any; }>;
	/** Whose clock the windows read. */
	timeZone?: CreateDiscountCodeRequestRulesScheduleTimeZoneEnum;
	/** The store's IANA zone (the api fills it from the store at save time). */
	storeTimeZone?: string | null;
}
export enum CreateDiscountCodeRequestRulesScheduleTimeZoneEnum {
	Store = 'store',
	Buyer = 'buyer'
}
export function CreateDiscountCodeRequestRulesScheduleFromJSON(json: any): CreateDiscountCodeRequestRulesSchedule {
	return CreateDiscountCodeRequestRulesScheduleFromJSONTyped(json, false);
}
export function CreateDiscountCodeRequestRulesScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesSchedule {
	if (json == null) return json;
	return {
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'windows': json['windows'] ?? undefined,
		'timeZone': json['timeZone'] ?? undefined,
		'storeTimeZone': json['storeTimeZone'] ?? undefined,
	};
}
export function CreateDiscountCodeRequestRulesScheduleToJSON(value?: CreateDiscountCodeRequestRulesSchedule | null): any {
	if (value == null) return value;
	return {
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'windows': value.windows,
		'timeZone': value.timeZone,
		'storeTimeZone': value.storeTimeZone,
	};
}
