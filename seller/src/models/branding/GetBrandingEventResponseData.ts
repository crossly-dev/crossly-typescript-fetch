import { exists } from '../../runtime.ts';
import { CreateBrandingEventCancelResponseData, CreateBrandingEventCancelResponseDataFromJSON, CreateBrandingEventCancelResponseDataToJSON } from './CreateBrandingEventCancelResponseData.ts';
import { GetBrandingEventResponseDataOneOfGroups, GetBrandingEventResponseDataOneOfGroupsFromJSON, GetBrandingEventResponseDataOneOfGroupsToJSON } from './GetBrandingEventResponseDataOneOfGroups.ts';
export interface GetBrandingEventResponseData {
	groups?: Array<GetBrandingEventResponseDataOneOfGroups>;
	items?: Array<CreateBrandingEventCancelResponseData>;
}
export function GetBrandingEventResponseDataFromJSON(json: any): GetBrandingEventResponseData {
	return GetBrandingEventResponseDataFromJSONTyped(json, false);
}
export function GetBrandingEventResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingEventResponseData {
	if (json == null) return json;
	return {
		'groups': !exists(json, 'groups') ? undefined : ((json['groups'] as Array<any>).map(GetBrandingEventResponseDataOneOfGroupsFromJSON)),
		'items': !exists(json, 'items') ? undefined : ((json['items'] as Array<any>).map(CreateBrandingEventCancelResponseDataFromJSON)),
	};
}
export function GetBrandingEventResponseDataToJSON(value?: GetBrandingEventResponseData | null): any {
	if (value == null) return value;
	return {
		'groups': value.groups === undefined ? undefined : ((value.groups as Array<any>).map(GetBrandingEventResponseDataOneOfGroupsToJSON)),
		'items': value.items === undefined ? undefined : ((value.items as Array<any>).map(CreateBrandingEventCancelResponseDataToJSON)),
	};
}
