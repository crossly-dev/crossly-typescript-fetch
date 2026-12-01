import { GetWorldRailResponse, GetWorldRailResponseFromJSON, GetWorldRailResponseToJSON } from '../world/GetWorldRailResponse.ts';
import { ListShowroomsItemBilling, ListShowroomsItemBillingFromJSON, ListShowroomsItemBillingToJSON } from './ListShowroomsItemBilling.ts';
export interface GetShowroomBillingResponseData {
	billing: ListShowroomsItemBilling;
	rails: GetWorldRailResponse;
}
export function GetShowroomBillingResponseDataFromJSON(json: any): GetShowroomBillingResponseData {
	return GetShowroomBillingResponseDataFromJSONTyped(json, false);
}
export function GetShowroomBillingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomBillingResponseData {
	if (json == null) return json;
	return {
		'billing': ListShowroomsItemBillingFromJSON(json['billing']),
		'rails': GetWorldRailResponseFromJSON(json['rails']),
	};
}
export function GetShowroomBillingResponseDataToJSON(value?: GetShowroomBillingResponseData | null): any {
	if (value == null) return value;
	return {
		'billing': ListShowroomsItemBillingToJSON(value.billing),
		'rails': GetWorldRailResponseToJSON(value.rails),
	};
}
