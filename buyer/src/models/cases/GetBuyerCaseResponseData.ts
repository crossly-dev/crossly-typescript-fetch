import { exists } from '../../runtime.ts';
import { GetBuyerCaseResponseDataCase, GetBuyerCaseResponseDataCaseFromJSON, GetBuyerCaseResponseDataCaseToJSON } from './GetBuyerCaseResponseDataCase.ts';
import { GetBuyerCaseResponseDataMessages, GetBuyerCaseResponseDataMessagesFromJSON, GetBuyerCaseResponseDataMessagesToJSON } from './GetBuyerCaseResponseDataMessages.ts';
import { GetBuyerCaseResponseDataPurchase, GetBuyerCaseResponseDataPurchaseFromJSON, GetBuyerCaseResponseDataPurchaseToJSON } from './GetBuyerCaseResponseDataPurchase.ts';
import { GetBuyerCaseResponseDataReturnShipment, GetBuyerCaseResponseDataReturnShipmentFromJSON, GetBuyerCaseResponseDataReturnShipmentToJSON } from './GetBuyerCaseResponseDataReturnShipment.ts';
export interface GetBuyerCaseResponseData {
	_case: GetBuyerCaseResponseDataCase;
	messages: Array<GetBuyerCaseResponseDataMessages>;
	purchase?: GetBuyerCaseResponseDataPurchase | null;
	returnShipment?: GetBuyerCaseResponseDataReturnShipment | null;
}
export function GetBuyerCaseResponseDataFromJSON(json: any): GetBuyerCaseResponseData {
	return GetBuyerCaseResponseDataFromJSONTyped(json, false);
}
export function GetBuyerCaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCaseResponseData {
	if (json == null) return json;
	return {
		'_case': GetBuyerCaseResponseDataCaseFromJSON(json['case']),
		'messages': ((json['messages'] as Array<any>).map(GetBuyerCaseResponseDataMessagesFromJSON)),
		'purchase': !exists(json, 'purchase') ? undefined : GetBuyerCaseResponseDataPurchaseFromJSON(json['purchase']),
		'returnShipment': !exists(json, 'returnShipment') ? undefined : GetBuyerCaseResponseDataReturnShipmentFromJSON(json['returnShipment']),
	};
}
export function GetBuyerCaseResponseDataToJSON(value?: GetBuyerCaseResponseData | null): any {
	if (value == null) return value;
	return {
		'case': GetBuyerCaseResponseDataCaseToJSON(value._case),
		'messages': ((value.messages as Array<any>).map(GetBuyerCaseResponseDataMessagesToJSON)),
		'purchase': GetBuyerCaseResponseDataPurchaseToJSON(value.purchase),
		'returnShipment': GetBuyerCaseResponseDataReturnShipmentToJSON(value.returnShipment),
	};
}
