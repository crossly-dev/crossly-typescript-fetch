export interface ListWorldVenuesItemTaken {
	startsOn: string;
	endsOn: string;
}
export function ListWorldVenuesItemTakenFromJSON(json: any): ListWorldVenuesItemTaken {
	return ListWorldVenuesItemTakenFromJSONTyped(json, false);
}
export function ListWorldVenuesItemTakenFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldVenuesItemTaken {
	if (json == null) return json;
	return {
		'startsOn': json['startsOn'],
		'endsOn': json['endsOn'],
	};
}
export function ListWorldVenuesItemTakenToJSON(value?: ListWorldVenuesItemTaken | null): any {
	if (value == null) return value;
	return {
		'startsOn': value.startsOn,
		'endsOn': value.endsOn,
	};
}
