export interface UpdateWorldAvatarLookRequest {
	look: any | null;
	appearance: { [key: string]: any; };
}
export function UpdateWorldAvatarLookRequestFromJSON(json: any): UpdateWorldAvatarLookRequest {
	return UpdateWorldAvatarLookRequestFromJSONTyped(json, false);
}
export function UpdateWorldAvatarLookRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAvatarLookRequest {
	if (json == null) return json;
	return {
		'look': json['look'],
		'appearance': json['appearance'],
	};
}
export function UpdateWorldAvatarLookRequestToJSON(value?: UpdateWorldAvatarLookRequest | null): any {
	if (value == null) return value;
	return {
		'look': value.look,
		'appearance': value.appearance,
	};
}
