import { CreateProfileMilestoneCelebrateResponseData, CreateProfileMilestoneCelebrateResponseDataFromJSON, CreateProfileMilestoneCelebrateResponseDataToJSON } from './CreateProfileMilestoneCelebrateResponseData.ts';
export interface CreateProfileMilestoneCelebrateResponse {
	data: CreateProfileMilestoneCelebrateResponseData;
}
export function CreateProfileMilestoneCelebrateResponseFromJSON(json: any): CreateProfileMilestoneCelebrateResponse {
	return CreateProfileMilestoneCelebrateResponseFromJSONTyped(json, false);
}
export function CreateProfileMilestoneCelebrateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfileMilestoneCelebrateResponse {
	if (json == null) return json;
	return {
		'data': CreateProfileMilestoneCelebrateResponseDataFromJSON(json['data']),
	};
}
export function CreateProfileMilestoneCelebrateResponseToJSON(value?: CreateProfileMilestoneCelebrateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateProfileMilestoneCelebrateResponseDataToJSON(value.data),
	};
}
