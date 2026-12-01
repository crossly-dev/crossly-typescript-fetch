export interface GetRentalResponseDataTimeline {
	key: GetRentalResponseDataTimelineKeyEnum;
	label: string;
	at?: string | null;
	done: boolean;
	current: boolean;
}
export enum GetRentalResponseDataTimelineKeyEnum {
	Requested = 'requested',
	Approved = 'approved',
	Shipped = 'shipped',
	Delivered = 'delivered',
	Returned = 'returned',
	Inspected = 'inspected',
	Settled = 'settled',
	ReturnShipped = 'return_shipped',
	InUse = 'in_use'
}
export function GetRentalResponseDataTimelineFromJSON(json: any): GetRentalResponseDataTimeline {
	return GetRentalResponseDataTimelineFromJSONTyped(json, false);
}
export function GetRentalResponseDataTimelineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalResponseDataTimeline {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'at': json['at'] ?? undefined,
		'done': json['done'],
		'current': json['current'],
	};
}
export function GetRentalResponseDataTimelineToJSON(value?: GetRentalResponseDataTimeline | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'at': value.at,
		'done': value.done,
		'current': value.current,
	};
}
