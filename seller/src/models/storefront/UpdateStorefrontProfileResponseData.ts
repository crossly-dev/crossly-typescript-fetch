import { UpdateStorefrontProfileResponseDataProfile, UpdateStorefrontProfileResponseDataProfileFromJSON, UpdateStorefrontProfileResponseDataProfileToJSON } from './UpdateStorefrontProfileResponseDataProfile.ts';
export interface UpdateStorefrontProfileResponseData {
	profile: UpdateStorefrontProfileResponseDataProfile;
}
export function UpdateStorefrontProfileResponseDataFromJSON(json: any): UpdateStorefrontProfileResponseData {
	return UpdateStorefrontProfileResponseDataFromJSONTyped(json, false);
}
export function UpdateStorefrontProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontProfileResponseData {
	if (json == null) return json;
	return {
		'profile': UpdateStorefrontProfileResponseDataProfileFromJSON(json['profile']),
	};
}
export function UpdateStorefrontProfileResponseDataToJSON(value?: UpdateStorefrontProfileResponseData | null): any {
	if (value == null) return value;
	return {
		'profile': UpdateStorefrontProfileResponseDataProfileToJSON(value.profile),
	};
}
