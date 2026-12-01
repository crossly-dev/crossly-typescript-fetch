import { NameSlug, NameSlugFromJSON, NameSlugToJSON } from '../common/NameSlug.ts';
export interface CreateStorefrontOnboardingSuggestResponse {
	data: NameSlug;
}
export function CreateStorefrontOnboardingSuggestResponseFromJSON(json: any): CreateStorefrontOnboardingSuggestResponse {
	return CreateStorefrontOnboardingSuggestResponseFromJSONTyped(json, false);
}
export function CreateStorefrontOnboardingSuggestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontOnboardingSuggestResponse {
	if (json == null) return json;
	return {
		'data': NameSlugFromJSON(json['data']),
	};
}
export function CreateStorefrontOnboardingSuggestResponseToJSON(value?: CreateStorefrontOnboardingSuggestResponse | null): any {
	if (value == null) return value;
	return {
		'data': NameSlugToJSON(value.data),
	};
}
