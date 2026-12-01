export interface CreateMobilePushTokenRequest {
	token: string;
	platform: CreateMobilePushTokenRequestPlatformEnum;
}
export enum CreateMobilePushTokenRequestPlatformEnum {
	Web = 'web',
	Ios = 'ios',
	Android = 'android'
}
export function CreateMobilePushTokenRequestFromJSON(json: any): CreateMobilePushTokenRequest {
	return CreateMobilePushTokenRequestFromJSONTyped(json, false);
}
export function CreateMobilePushTokenRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMobilePushTokenRequest {
	if (json == null) return json;
	return {
		'token': json['token'],
		'platform': json['platform'],
	};
}
export function CreateMobilePushTokenRequestToJSON(value?: CreateMobilePushTokenRequest | null): any {
	if (value == null) return value;
	return {
		'token': value.token,
		'platform': value.platform,
	};
}
