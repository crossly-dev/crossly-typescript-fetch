import { exists } from '../../runtime.ts';
import { CreateSavedViewRequestLayout, CreateSavedViewRequestLayoutFromJSON, CreateSavedViewRequestLayoutToJSON } from './CreateSavedViewRequestLayout.ts';
export interface CreateSavedViewRequest {
	resource: CreateSavedViewRequestResourceEnum;
	name: string;
	filters?: { [key: string]: any; };
	viewMode?: string | null;
	layout?: CreateSavedViewRequestLayout | null;
	isDefault?: boolean;
	visibility?: CreateSavedViewRequestVisibilityEnum;
	pinned?: boolean;
}
export enum CreateSavedViewRequestResourceEnum {
	Sales = 'sales',
	Listings = 'listings',
	Inventory = 'inventory',
	Orders = 'orders',
	Offers = 'offers',
	Inbox = 'inbox',
	Returns = 'returns',
	Issues = 'issues',
	Publishing = 'publishing',
	Customers = 'customers',
	AutomationRuns = 'automation_runs'
}/**
*/
export enum CreateSavedViewRequestVisibilityEnum {
	Private = 'private',
	Store = 'store'
}
export function CreateSavedViewRequestFromJSON(json: any): CreateSavedViewRequest {
	return CreateSavedViewRequestFromJSONTyped(json, false);
}
export function CreateSavedViewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSavedViewRequest {
	if (json == null) return json;
	return {
		'resource': json['resource'],
		'name': json['name'],
		'filters': json['filters'] ?? undefined,
		'viewMode': json['viewMode'] ?? undefined,
		'layout': !exists(json, 'layout') ? undefined : CreateSavedViewRequestLayoutFromJSON(json['layout']),
		'isDefault': json['isDefault'] ?? undefined,
		'visibility': json['visibility'] ?? undefined,
		'pinned': json['pinned'] ?? undefined,
	};
}
export function CreateSavedViewRequestToJSON(value?: CreateSavedViewRequest | null): any {
	if (value == null) return value;
	return {
		'resource': value.resource,
		'name': value.name,
		'filters': value.filters,
		'viewMode': value.viewMode,
		'layout': CreateSavedViewRequestLayoutToJSON(value.layout),
		'isDefault': value.isDefault,
		'visibility': value.visibility,
		'pinned': value.pinned,
	};
}
