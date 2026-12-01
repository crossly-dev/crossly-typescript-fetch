import { exists } from '../../runtime.ts';
import { CreateListingSearchParseResponseFiltersAdvanced, CreateListingSearchParseResponseFiltersAdvancedFromJSON, CreateListingSearchParseResponseFiltersAdvancedToJSON } from './CreateListingSearchParseResponseFiltersAdvanced.ts';
export interface CreateListingSearchParseResponseFilters {
	search?: string | null;
	statusTab?: CreateListingSearchParseResponseFiltersStatusTabEnum;
	platformFilter?: Array<string> | null;
	platformMode?: CreateListingSearchParseResponseFiltersPlatformModeEnum;
	tagFilter?: Array<string> | null;
	scheduled?: boolean | null;
	publishState?: CreateListingSearchParseResponseFiltersPublishStateEnum;
	sort?: string | null;
	advanced?: CreateListingSearchParseResponseFiltersAdvanced | null;
}
export enum CreateListingSearchParseResponseFiltersStatusTabEnum {
	empty = '',
	active = 'active',
	draft = 'draft',
	archived = 'archived',
	sold = 'sold'
}/**
*/
export enum CreateListingSearchParseResponseFiltersPlatformModeEnum {
	Listed = 'listed',
	NotListed = 'not_listed'
}/**
*/
export enum CreateListingSearchParseResponseFiltersPublishStateEnum {
	Failed = 'failed'
}
export function CreateListingSearchParseResponseFiltersFromJSON(json: any): CreateListingSearchParseResponseFilters {
	return CreateListingSearchParseResponseFiltersFromJSONTyped(json, false);
}
export function CreateListingSearchParseResponseFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingSearchParseResponseFilters {
	if (json == null) return json;
	return {
		'search': json['search'] ?? undefined,
		'statusTab': json['statusTab'] ?? undefined,
		'platformFilter': json['platformFilter'] ?? undefined,
		'platformMode': json['platformMode'] ?? undefined,
		'tagFilter': json['tagFilter'] ?? undefined,
		'scheduled': json['scheduled'] ?? undefined,
		'publishState': json['publishState'] ?? undefined,
		'sort': json['sort'] ?? undefined,
		'advanced': !exists(json, 'advanced') ? undefined : CreateListingSearchParseResponseFiltersAdvancedFromJSON(json['advanced']),
	};
}
export function CreateListingSearchParseResponseFiltersToJSON(value?: CreateListingSearchParseResponseFilters | null): any {
	if (value == null) return value;
	return {
		'search': value.search,
		'statusTab': value.statusTab,
		'platformFilter': value.platformFilter,
		'platformMode': value.platformMode,
		'tagFilter': value.tagFilter,
		'scheduled': value.scheduled,
		'publishState': value.publishState,
		'sort': value.sort,
		'advanced': CreateListingSearchParseResponseFiltersAdvancedToJSON(value.advanced),
	};
}
