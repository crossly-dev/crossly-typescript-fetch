import { exists } from '../../runtime.ts';
import { CreateProductFeedRequestFilters, CreateProductFeedRequestFiltersFromJSON, CreateProductFeedRequestFiltersToJSON } from './CreateProductFeedRequestFilters.ts';
import { CreateProductFeedRequestSettings, CreateProductFeedRequestSettingsFromJSON, CreateProductFeedRequestSettingsToJSON } from './CreateProductFeedRequestSettings.ts';
export interface UpdateProductFeedRequest {
	name?: string;
	format?: UpdateProductFeedRequestFormatEnum;
	enabled?: boolean;
	filters?: CreateProductFeedRequestFilters;
	settings?: CreateProductFeedRequestSettings;
}
export enum UpdateProductFeedRequestFormatEnum {
	Json = 'json',
	Csv = 'csv',
	Xml = 'xml',
	Tsv = 'tsv',
	Atom = 'atom'
}
export function UpdateProductFeedRequestFromJSON(json: any): UpdateProductFeedRequest {
	return UpdateProductFeedRequestFromJSONTyped(json, false);
}
export function UpdateProductFeedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductFeedRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'format': json['format'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
		'filters': !exists(json, 'filters') ? undefined : CreateProductFeedRequestFiltersFromJSON(json['filters']),
		'settings': !exists(json, 'settings') ? undefined : CreateProductFeedRequestSettingsFromJSON(json['settings']),
	};
}
export function UpdateProductFeedRequestToJSON(value?: UpdateProductFeedRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'format': value.format,
		'enabled': value.enabled,
		'filters': CreateProductFeedRequestFiltersToJSON(value.filters),
		'settings': CreateProductFeedRequestSettingsToJSON(value.settings),
	};
}
