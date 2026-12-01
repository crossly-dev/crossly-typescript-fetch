export interface ListBuyerLayawaysItemSchedule {
	dueAt: string;
	cents: number;
	paid: boolean;
}
export function ListBuyerLayawaysItemScheduleFromJSON(json: any): ListBuyerLayawaysItemSchedule {
	return ListBuyerLayawaysItemScheduleFromJSONTyped(json, false);
}
export function ListBuyerLayawaysItemScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLayawaysItemSchedule {
	if (json == null) return json;
	return {
		'dueAt': json['dueAt'],
		'cents': json['cents'],
		'paid': json['paid'],
	};
}
export function ListBuyerLayawaysItemScheduleToJSON(value?: ListBuyerLayawaysItemSchedule | null): any {
	if (value == null) return value;
	return {
		'dueAt': value.dueAt,
		'cents': value.cents,
		'paid': value.paid,
	};
}
