import { exists } from '../../runtime.ts';
import { CreateSavedViewRequestLayout, CreateSavedViewRequestLayoutFromJSON, CreateSavedViewRequestLayoutToJSON } from './CreateSavedViewRequestLayout.ts';
export interface UpdateSavedViewRequest {
	name?: string;
	filters?: { [key: string]: any; };
	viewMode?: string | null;
	layout?: CreateSavedViewRequestLayout | null;
	isDefault?: boolean;
	visibility?: UpdateSavedViewRequestVisibilityEnum;
	pinned?: boolean;
	sortOrder?: number;
}
export enum UpdateSavedViewRequestVisibilityEnum {
	Private = 'private',
	Store = 'store'
}
export function UpdateSavedViewRequestFromJSON(json: any): UpdateSavedViewRequest {
	return UpdateSavedViewRequestFromJSONTyped(json, false);
}
export function UpdateSavedViewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSavedViewRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'filters': json['filters'] ?? undefined,
		'viewMode': json['viewMode'] ?? undefined,
		'layout': !exists(json, 'layout') ? undefined : CreateSavedViewRequestLayoutFromJSON(json['layout']),
		'isDefault': json['isDefault'] ?? undefined,
		'visibility': json['visibility'] ?? undefined,
		'pinned': json['pinned'] ?? undefined,
		'sortOrder': json['sortOrder'] ?? undefined,
	};
}
export function UpdateSavedViewRequestToJSON(value?: UpdateSavedViewRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'filters': value.filters,
		'viewMode': value.viewMode,
		'layout': CreateSavedViewRequestLayoutToJSON(value.layout),
		'isDefault': value.isDefault,
		'visibility': value.visibility,
		'pinned': value.pinned,
		'sortOrder': value.sortOrder,
	};
}
