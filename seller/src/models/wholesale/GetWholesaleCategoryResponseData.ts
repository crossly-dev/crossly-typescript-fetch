import { GetAnalyticProgramResponseDataDimensionOptions, GetAnalyticProgramResponseDataDimensionOptionsFromJSON, GetAnalyticProgramResponseDataDimensionOptionsToJSON } from '../analytic/GetAnalyticProgramResponseDataDimensionOptions.ts';
import { GetWholesaleCategoryResponseDataItems, GetWholesaleCategoryResponseDataItemsFromJSON, GetWholesaleCategoryResponseDataItemsToJSON } from './GetWholesaleCategoryResponseDataItems.ts';
export interface GetWholesaleCategoryResponseData {
	groups: Array<GetAnalyticProgramResponseDataDimensionOptions>;
	items: Array<GetWholesaleCategoryResponseDataItems>;
}
export function GetWholesaleCategoryResponseDataFromJSON(json: any): GetWholesaleCategoryResponseData {
	return GetWholesaleCategoryResponseDataFromJSONTyped(json, false);
}
export function GetWholesaleCategoryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCategoryResponseData {
	if (json == null) return json;
	return {
		'groups': ((json['groups'] as Array<any>).map(GetAnalyticProgramResponseDataDimensionOptionsFromJSON)),
		'items': ((json['items'] as Array<any>).map(GetWholesaleCategoryResponseDataItemsFromJSON)),
	};
}
export function GetWholesaleCategoryResponseDataToJSON(value?: GetWholesaleCategoryResponseData | null): any {
	if (value == null) return value;
	return {
		'groups': ((value.groups as Array<any>).map(GetAnalyticProgramResponseDataDimensionOptionsToJSON)),
		'items': ((value.items as Array<any>).map(GetWholesaleCategoryResponseDataItemsToJSON)),
	};
}
