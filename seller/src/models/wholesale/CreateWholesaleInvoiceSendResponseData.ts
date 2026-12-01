export interface CreateWholesaleInvoiceSendResponseData {
	sent: boolean;
}
export function CreateWholesaleInvoiceSendResponseDataFromJSON(json: any): CreateWholesaleInvoiceSendResponseData {
	return CreateWholesaleInvoiceSendResponseDataFromJSONTyped(json, false);
}
export function CreateWholesaleInvoiceSendResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceSendResponseData {
	if (json == null) return json;
	return {
		'sent': json['sent'],
	};
}
export function CreateWholesaleInvoiceSendResponseDataToJSON(value?: CreateWholesaleInvoiceSendResponseData | null): any {
	if (value == null) return value;
	return {
		'sent': value.sent,
	};
}
