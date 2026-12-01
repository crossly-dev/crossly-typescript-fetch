export interface ListWorldPlaceTradeTablesItemLine {
	waiting: number;
	yourPlace?: number | null;
	priority: boolean;
}
export function ListWorldPlaceTradeTablesItemLineFromJSON(json: any): ListWorldPlaceTradeTablesItemLine {
	return ListWorldPlaceTradeTablesItemLineFromJSONTyped(json, false);
}
export function ListWorldPlaceTradeTablesItemLineFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceTradeTablesItemLine {
	if (json == null) return json;
	return {
		'waiting': json['waiting'],
		'yourPlace': json['yourPlace'] ?? undefined,
		'priority': json['priority'],
	};
}
export function ListWorldPlaceTradeTablesItemLineToJSON(value?: ListWorldPlaceTradeTablesItemLine | null): any {
	if (value == null) return value;
	return {
		'waiting': value.waiting,
		'yourPlace': value.yourPlace,
		'priority': value.priority,
	};
}
