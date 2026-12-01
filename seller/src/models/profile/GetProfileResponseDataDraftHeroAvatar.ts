/** No avatar → initials on the accent. */
export interface GetProfileResponseDataDraftHeroAvatar {
	shape: GetProfileResponseDataDraftHeroAvatarShapeEnum;
	ring: boolean;
}
export enum GetProfileResponseDataDraftHeroAvatarShapeEnum {
	Square = 'square',
	Circle = 'circle',
	Rounded = 'rounded'
}
export function GetProfileResponseDataDraftHeroAvatarFromJSON(json: any): GetProfileResponseDataDraftHeroAvatar {
	return GetProfileResponseDataDraftHeroAvatarFromJSONTyped(json, false);
}
export function GetProfileResponseDataDraftHeroAvatarFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseDataDraftHeroAvatar {
	if (json == null) return json;
	return {
		'shape': json['shape'],
		'ring': json['ring'],
	};
}
export function GetProfileResponseDataDraftHeroAvatarToJSON(value?: GetProfileResponseDataDraftHeroAvatar | null): any {
	if (value == null) return value;
	return {
		'shape': value.shape,
		'ring': value.ring,
	};
}
