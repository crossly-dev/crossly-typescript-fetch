import { exists } from '../../runtime.ts';
import { UpdateBuyerHomeRequestDecor, UpdateBuyerHomeRequestDecorFromJSON, UpdateBuyerHomeRequestDecorToJSON } from './UpdateBuyerHomeRequestDecor.ts';
export interface UpdateBuyerHomeRequest {
	privacy?: UpdateBuyerHomeRequestPrivacyEnum;
	theme?: UpdateBuyerHomeRequestThemeEnum;
	decor?: UpdateBuyerHomeRequestDecor | null;
	vaultWallValues?: boolean;
}
export enum UpdateBuyerHomeRequestPrivacyEnum {
	Open = 'open',
	Friends = 'friends',
	Locked = 'locked'
}/**
*/
export enum UpdateBuyerHomeRequestThemeEnum {
	Studio = 'studio',
	Noir = 'noir',
	Daylight = 'daylight',
	Vitrine = 'vitrine',
	Storybook = 'storybook'
}
export function UpdateBuyerHomeRequestFromJSON(json: any): UpdateBuyerHomeRequest {
	return UpdateBuyerHomeRequestFromJSONTyped(json, false);
}
export function UpdateBuyerHomeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomeRequest {
	if (json == null) return json;
	return {
		'privacy': json['privacy'] ?? undefined,
		'theme': json['theme'] ?? undefined,
		'decor': !exists(json, 'decor') ? undefined : UpdateBuyerHomeRequestDecorFromJSON(json['decor']),
		'vaultWallValues': json['vaultWallValues'] ?? undefined,
	};
}
export function UpdateBuyerHomeRequestToJSON(value?: UpdateBuyerHomeRequest | null): any {
	if (value == null) return value;
	return {
		'privacy': value.privacy,
		'theme': value.theme,
		'decor': UpdateBuyerHomeRequestDecorToJSON(value.decor),
		'vaultWallValues': value.vaultWallValues,
	};
}
