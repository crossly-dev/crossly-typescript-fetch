import { exists } from '../../runtime.ts';
import { CreateAutomaticDiscountRequestScheduleWindows, CreateAutomaticDiscountRequestScheduleWindowsFromJSON, CreateAutomaticDiscountRequestScheduleWindowsToJSON } from './CreateAutomaticDiscountRequestScheduleWindows.ts';
export interface CreateAutomaticDiscountRequestSchedule {
	startsAt?: string | null;
	endsAt?: string | null;
	windows?: Array<CreateAutomaticDiscountRequestScheduleWindows>;
	/** Whose clock the windows read. */
	timeZone?: CreateAutomaticDiscountRequestScheduleTimeZoneEnum;
	/** The store's IANA zone (the api fills it from the store at save time). */
	storeTimeZone?: string | null;
}
export enum CreateAutomaticDiscountRequestScheduleTimeZoneEnum {
	Store = 'store',
	Buyer = 'buyer'
}
export function CreateAutomaticDiscountRequestScheduleFromJSON(json: any): CreateAutomaticDiscountRequestSchedule {
	return CreateAutomaticDiscountRequestScheduleFromJSONTyped(json, false);
}
export function CreateAutomaticDiscountRequestScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountRequestSchedule {
	if (json == null) return json;
	return {
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'windows': !exists(json, 'windows') ? undefined : ((json['windows'] as Array<any>).map(CreateAutomaticDiscountRequestScheduleWindowsFromJSON)),
		'timeZone': json['timeZone'] ?? undefined,
		'storeTimeZone': json['storeTimeZone'] ?? undefined,
	};
}
export function CreateAutomaticDiscountRequestScheduleToJSON(value?: CreateAutomaticDiscountRequestSchedule | null): any {
	if (value == null) return value;
	return {
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'windows': value.windows === undefined ? undefined : ((value.windows as Array<any>).map(CreateAutomaticDiscountRequestScheduleWindowsToJSON)),
		'timeZone': value.timeZone,
		'storeTimeZone': value.storeTimeZone,
	};
}
