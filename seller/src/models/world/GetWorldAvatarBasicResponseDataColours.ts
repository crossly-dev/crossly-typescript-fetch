export interface GetWorldAvatarBasicResponseDataColours {
	key: string;
	label: string;
	hex: string;
}
export function GetWorldAvatarBasicResponseDataColoursFromJSON(json: any): GetWorldAvatarBasicResponseDataColours {
	return GetWorldAvatarBasicResponseDataColoursFromJSONTyped(json, false);
}
export function GetWorldAvatarBasicResponseDataColoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarBasicResponseDataColours {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'hex': json['hex'],
	};
}
export function GetWorldAvatarBasicResponseDataColoursToJSON(value?: GetWorldAvatarBasicResponseDataColours | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'hex': value.hex,
	};
}
