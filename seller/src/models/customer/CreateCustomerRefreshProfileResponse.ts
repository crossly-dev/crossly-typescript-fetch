import { CreateCustomerRefreshProfileResponsePlatforms, CreateCustomerRefreshProfileResponsePlatformsFromJSON, CreateCustomerRefreshProfileResponsePlatformsToJSON } from './CreateCustomerRefreshProfileResponsePlatforms.ts';
export interface CreateCustomerRefreshProfileResponse {
	handle: string;
	platforms: Array<CreateCustomerRefreshProfileResponsePlatforms>;
}
export function CreateCustomerRefreshProfileResponseFromJSON(json: any): CreateCustomerRefreshProfileResponse {
	return CreateCustomerRefreshProfileResponseFromJSONTyped(json, false);
}
export function CreateCustomerRefreshProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerRefreshProfileResponse {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'platforms': ((json['platforms'] as Array<any>).map(CreateCustomerRefreshProfileResponsePlatformsFromJSON)),
	};
}
export function CreateCustomerRefreshProfileResponseToJSON(value?: CreateCustomerRefreshProfileResponse | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'platforms': ((value.platforms as Array<any>).map(CreateCustomerRefreshProfileResponsePlatformsToJSON)),
	};
}
