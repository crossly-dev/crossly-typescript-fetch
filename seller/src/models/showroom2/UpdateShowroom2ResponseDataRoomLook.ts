export interface UpdateShowroom2ResponseDataRoomLook {
	theme?: UpdateShowroom2ResponseDataRoomLookThemeEnum;
	wall?: UpdateShowroom2ResponseDataRoomLookWallEnum;
	floor?: UpdateShowroom2ResponseDataRoomLookFloorEnum;
	coveColour?: string | null;
	coveIntensity?: number | null;
	shopfront?: string | null;
	shopfrontColour?: string | null;
	facade?: string | null;
	signStyle?: string | null;
	signFont?: string | null;
	windowMood?: UpdateShowroom2ResponseDataRoomLookWindowMoodEnum;
}
export enum UpdateShowroom2ResponseDataRoomLookThemeEnum {
	Studio = 'studio',
	Noir = 'noir',
	Daylight = 'daylight',
	Vitrine = 'vitrine',
	Street = 'street',
	Storybook = 'storybook'
}/**
*/
export enum UpdateShowroom2ResponseDataRoomLookWallEnum {
	Metal = 'metal',
	Plaster = 'plaster',
	Concrete = 'concrete',
	Wood = 'wood',
	Walnut = 'walnut',
	Leather = 'leather',
	Felt = 'felt',
	Cardboard = 'cardboard',
	Marble = 'marble',
	Oak = 'oak',
	BrushedSteel = 'brushed_steel',
	Carpet = 'carpet',
	Tile = 'tile',
	PaintedMetal = 'painted_metal'
}/**
*/
export enum UpdateShowroom2ResponseDataRoomLookFloorEnum {
	Metal = 'metal',
	Plaster = 'plaster',
	Concrete = 'concrete',
	Wood = 'wood',
	Walnut = 'walnut',
	Leather = 'leather',
	Felt = 'felt',
	Cardboard = 'cardboard',
	Marble = 'marble',
	Oak = 'oak',
	BrushedSteel = 'brushed_steel',
	Carpet = 'carpet',
	Tile = 'tile',
	PaintedMetal = 'painted_metal'
}/**
*/
export enum UpdateShowroom2ResponseDataRoomLookWindowMoodEnum {
	None = 'none',
	Party = 'party',
	Warm = 'warm',
	Candle = 'candle',
	Cool = 'cool'
}
export function UpdateShowroom2ResponseDataRoomLookFromJSON(json: any): UpdateShowroom2ResponseDataRoomLook {
	return UpdateShowroom2ResponseDataRoomLookFromJSONTyped(json, false);
}
export function UpdateShowroom2ResponseDataRoomLookFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseDataRoomLook {
	if (json == null) return json;
	return {
		'theme': json['theme'] ?? undefined,
		'wall': json['wall'] ?? undefined,
		'floor': json['floor'] ?? undefined,
		'coveColour': json['coveColour'] ?? undefined,
		'coveIntensity': json['coveIntensity'] ?? undefined,
		'shopfront': json['shopfront'] ?? undefined,
		'shopfrontColour': json['shopfrontColour'] ?? undefined,
		'facade': json['facade'] ?? undefined,
		'signStyle': json['signStyle'] ?? undefined,
		'signFont': json['signFont'] ?? undefined,
		'windowMood': json['windowMood'] ?? undefined,
	};
}
export function UpdateShowroom2ResponseDataRoomLookToJSON(value?: UpdateShowroom2ResponseDataRoomLook | null): any {
	if (value == null) return value;
	return {
		'theme': value.theme,
		'wall': value.wall,
		'floor': value.floor,
		'coveColour': value.coveColour,
		'coveIntensity': value.coveIntensity,
		'shopfront': value.shopfront,
		'shopfrontColour': value.shopfrontColour,
		'facade': value.facade,
		'signStyle': value.signStyle,
		'signFont': value.signFont,
		'windowMood': value.windowMood,
	};
}
