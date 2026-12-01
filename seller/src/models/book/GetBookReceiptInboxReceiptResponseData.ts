import { CreateBookReceiptInboxReceiptAcceptResponseDataReceipt, CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSON, CreateBookReceiptInboxReceiptAcceptResponseDataReceiptToJSON } from './CreateBookReceiptInboxReceiptAcceptResponseDataReceipt.ts';
import { GetAnalyticExperimentResponseDataPage, GetAnalyticExperimentResponseDataPageFromJSON, GetAnalyticExperimentResponseDataPageToJSON } from '../analytic/GetAnalyticExperimentResponseDataPage.ts';
export interface GetBookReceiptInboxReceiptResponseData {
	items: Array<CreateBookReceiptInboxReceiptAcceptResponseDataReceipt>;
	page: GetAnalyticExperimentResponseDataPage;
}
export function GetBookReceiptInboxReceiptResponseDataFromJSON(json: any): GetBookReceiptInboxReceiptResponseData {
	return GetBookReceiptInboxReceiptResponseDataFromJSONTyped(json, false);
}
export function GetBookReceiptInboxReceiptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookReceiptInboxReceiptResponseData {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSON)),
		'page': GetAnalyticExperimentResponseDataPageFromJSON(json['page']),
	};
}
export function GetBookReceiptInboxReceiptResponseDataToJSON(value?: GetBookReceiptInboxReceiptResponseData | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(CreateBookReceiptInboxReceiptAcceptResponseDataReceiptToJSON)),
		'page': GetAnalyticExperimentResponseDataPageToJSON(value.page),
	};
}
