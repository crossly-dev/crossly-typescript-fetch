import { ListEmailProvidersItem, ListEmailProvidersItemFromJSON, ListEmailProvidersItemToJSON } from './ListEmailProvidersItem.ts';
export interface UpdateEmailProviderResponse {
	data: ListEmailProvidersItem;
}
export function UpdateEmailProviderResponseFromJSON(json: any): UpdateEmailProviderResponse {
	return UpdateEmailProviderResponseFromJSONTyped(json, false);
}
export function UpdateEmailProviderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEmailProviderResponse {
	if (json == null) return json;
	return {
		'data': ListEmailProvidersItemFromJSON(json['data']),
	};
}
export function UpdateEmailProviderResponseToJSON(value?: UpdateEmailProviderResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListEmailProvidersItemToJSON(value.data),
	};
}
