export interface GetShowroomResponseDataRoomProps {
	model: string;
	position: Array<number>;
	rotationY?: number | null;
	scale?: number | null;
	itemId?: string | null;
}
export function GetShowroomResponseDataRoomPropsFromJSON(json: any): GetShowroomResponseDataRoomProps {
	return GetShowroomResponseDataRoomPropsFromJSONTyped(json, false);
}
export function GetShowroomResponseDataRoomPropsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomResponseDataRoomProps {
	if (json == null) return json;
	return {
		'model': json['model'],
		'position': json['position'],
		'rotationY': json['rotationY'] ?? undefined,
		'scale': json['scale'] ?? undefined,
		'itemId': json['itemId'] ?? undefined,
	};
}
export function GetShowroomResponseDataRoomPropsToJSON(value?: GetShowroomResponseDataRoomProps | null): any {
	if (value == null) return value;
	return {
		'model': value.model,
		'position': value.position,
		'rotationY': value.rotationY,
		'scale': value.scale,
		'itemId': value.itemId,
	};
}
