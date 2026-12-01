import { ListIntegrationQuickbookTaxCodesItem, ListIntegrationQuickbookTaxCodesItemFromJSON, ListIntegrationQuickbookTaxCodesItemToJSON } from '../integration/ListIntegrationQuickbookTaxCodesItem.ts';
export interface UpdateDeviceResponse {
	data: ListIntegrationQuickbookTaxCodesItem;
}
export function UpdateDeviceResponseFromJSON(json: any): UpdateDeviceResponse {
	return UpdateDeviceResponseFromJSONTyped(json, false);
}
export function UpdateDeviceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeviceResponse {
	if (json == null) return json;
	return {
		'data': ListIntegrationQuickbookTaxCodesItemFromJSON(json['data']),
	};
}
export function UpdateDeviceResponseToJSON(value?: UpdateDeviceResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListIntegrationQuickbookTaxCodesItemToJSON(value.data),
	};
}
