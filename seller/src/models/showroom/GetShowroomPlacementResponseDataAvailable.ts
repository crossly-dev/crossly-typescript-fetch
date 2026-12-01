export interface GetShowroomPlacementResponseDataAvailable {
	plotId: string;
	/** The street's slug. */
	street: string;
	number: number;
	/** "12 Main Street". */
	label: string;
	tenure: GetShowroomPlacementResponseDataAvailableTenureEnum;
	showroomId?: string | null;
}
export enum GetShowroomPlacementResponseDataAvailableTenureEnum {
	Owned = 'owned',
	Rented = 'rented'
}
export function GetShowroomPlacementResponseDataAvailableFromJSON(json: any): GetShowroomPlacementResponseDataAvailable {
	return GetShowroomPlacementResponseDataAvailableFromJSONTyped(json, false);
}
export function GetShowroomPlacementResponseDataAvailableFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomPlacementResponseDataAvailable {
	if (json == null) return json;
	return {
		'plotId': json['plotId'],
		'street': json['street'],
		'number': json['number'],
		'label': json['label'],
		'tenure': json['tenure'],
		'showroomId': json['showroomId'] ?? undefined,
	};
}
export function GetShowroomPlacementResponseDataAvailableToJSON(value?: GetShowroomPlacementResponseDataAvailable | null): any {
	if (value == null) return value;
	return {
		'plotId': value.plotId,
		'street': value.street,
		'number': value.number,
		'label': value.label,
		'tenure': value.tenure,
		'showroomId': value.showroomId,
	};
}
