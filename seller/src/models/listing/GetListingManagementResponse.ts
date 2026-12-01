import { exists } from '../../runtime.ts';
import { GetListingManagementResponseData, GetListingManagementResponseDataFromJSON, GetListingManagementResponseDataToJSON } from './GetListingManagementResponseData.ts';
export interface GetListingManagementResponse {
	data?: GetListingManagementResponseData | null;
}
export function GetListingManagementResponseFromJSON(json: any): GetListingManagementResponse {
	return GetListingManagementResponseFromJSONTyped(json, false);
}
export function GetListingManagementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingManagementResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetListingManagementResponseDataFromJSON(json['data']),
	};
}
export function GetListingManagementResponseToJSON(value?: GetListingManagementResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetListingManagementResponseDataToJSON(value.data),
	};
}
