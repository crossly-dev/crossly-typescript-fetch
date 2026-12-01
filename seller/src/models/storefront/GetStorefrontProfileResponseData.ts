import { GetStorefrontProfileResponseDataProfile, GetStorefrontProfileResponseDataProfileFromJSON, GetStorefrontProfileResponseDataProfileToJSON } from './GetStorefrontProfileResponseDataProfile.ts';
export interface GetStorefrontProfileResponseData {
	profile: GetStorefrontProfileResponseDataProfile;
}
export function GetStorefrontProfileResponseDataFromJSON(json: any): GetStorefrontProfileResponseData {
	return GetStorefrontProfileResponseDataFromJSONTyped(json, false);
}
export function GetStorefrontProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontProfileResponseData {
	if (json == null) return json;
	return {
		'profile': GetStorefrontProfileResponseDataProfileFromJSON(json['profile']),
	};
}
export function GetStorefrontProfileResponseDataToJSON(value?: GetStorefrontProfileResponseData | null): any {
	if (value == null) return value;
	return {
		'profile': GetStorefrontProfileResponseDataProfileToJSON(value.profile),
	};
}
