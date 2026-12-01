export interface CreateOrderEventRequestEventsTracking {
	number: string;
	carrier?: string;
}
export function CreateOrderEventRequestEventsTrackingFromJSON(json: any): CreateOrderEventRequestEventsTracking {
	return CreateOrderEventRequestEventsTrackingFromJSONTyped(json, false);
}
export function CreateOrderEventRequestEventsTrackingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderEventRequestEventsTracking {
	if (json == null) return json;
	return {
		'number': json['number'],
		'carrier': json['carrier'] ?? undefined,
	};
}
export function CreateOrderEventRequestEventsTrackingToJSON(value?: CreateOrderEventRequestEventsTracking | null): any {
	if (value == null) return value;
	return {
		'number': value.number,
		'carrier': value.carrier,
	};
}
