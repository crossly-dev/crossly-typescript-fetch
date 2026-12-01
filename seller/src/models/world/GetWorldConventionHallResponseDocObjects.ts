export interface GetWorldConventionHallResponseDocObjects {
	id: string;
	kind: GetWorldConventionHallResponseDocObjectsKindEnum;
	position: Array<number>;
	rotationY: number;
	/** booth: {tierId, boothKey}; sign: {text}; others: {}. */
	props: { [key: string]: any; };
}
export enum GetWorldConventionHallResponseDocObjectsKindEnum {
	Stage = 'stage',
	Booth = 'booth',
	Sign = 'sign',
	Kiosk = 'kiosk',
	Entrance = 'entrance'
}
export function GetWorldConventionHallResponseDocObjectsFromJSON(json: any): GetWorldConventionHallResponseDocObjects {
	return GetWorldConventionHallResponseDocObjectsFromJSONTyped(json, false);
}
export function GetWorldConventionHallResponseDocObjectsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionHallResponseDocObjects {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'position': json['position'],
		'rotationY': json['rotationY'],
		'props': json['props'],
	};
}
export function GetWorldConventionHallResponseDocObjectsToJSON(value?: GetWorldConventionHallResponseDocObjects | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'position': value.position,
		'rotationY': value.rotationY,
		'props': value.props,
	};
}
