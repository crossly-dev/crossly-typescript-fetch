export interface GetWorldAvatarBasicResponseDataDefault {
	top: string;
	outer?: string | null;
	bottom: string;
	shoes: string;
	hat: string;
}
export function GetWorldAvatarBasicResponseDataDefaultFromJSON(json: any): GetWorldAvatarBasicResponseDataDefault {
	return GetWorldAvatarBasicResponseDataDefaultFromJSONTyped(json, false);
}
export function GetWorldAvatarBasicResponseDataDefaultFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarBasicResponseDataDefault {
	if (json == null) return json;
	return {
		'top': json['top'],
		'outer': json['outer'] ?? undefined,
		'bottom': json['bottom'],
		'shoes': json['shoes'],
		'hat': json['hat'],
	};
}
export function GetWorldAvatarBasicResponseDataDefaultToJSON(value?: GetWorldAvatarBasicResponseDataDefault | null): any {
	if (value == null) return value;
	return {
		'top': value.top,
		'outer': value.outer,
		'bottom': value.bottom,
		'shoes': value.shoes,
		'hat': value.hat,
	};
}
