import { GetBuyerGiftFinderOptionResponseDataBudgets, GetBuyerGiftFinderOptionResponseDataBudgetsFromJSON, GetBuyerGiftFinderOptionResponseDataBudgetsToJSON } from './GetBuyerGiftFinderOptionResponseDataBudgets.ts';
import { GetBuyerGiftFinderOptionResponseDataRecipients, GetBuyerGiftFinderOptionResponseDataRecipientsFromJSON, GetBuyerGiftFinderOptionResponseDataRecipientsToJSON } from './GetBuyerGiftFinderOptionResponseDataRecipients.ts';
export interface GetBuyerGiftFinderOptionResponseData {
	recipients: Array<GetBuyerGiftFinderOptionResponseDataRecipients>;
	budgets: Array<GetBuyerGiftFinderOptionResponseDataBudgets>;
}
export function GetBuyerGiftFinderOptionResponseDataFromJSON(json: any): GetBuyerGiftFinderOptionResponseData {
	return GetBuyerGiftFinderOptionResponseDataFromJSONTyped(json, false);
}
export function GetBuyerGiftFinderOptionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGiftFinderOptionResponseData {
	if (json == null) return json;
	return {
		'recipients': ((json['recipients'] as Array<any>).map(GetBuyerGiftFinderOptionResponseDataRecipientsFromJSON)),
		'budgets': ((json['budgets'] as Array<any>).map(GetBuyerGiftFinderOptionResponseDataBudgetsFromJSON)),
	};
}
export function GetBuyerGiftFinderOptionResponseDataToJSON(value?: GetBuyerGiftFinderOptionResponseData | null): any {
	if (value == null) return value;
	return {
		'recipients': ((value.recipients as Array<any>).map(GetBuyerGiftFinderOptionResponseDataRecipientsToJSON)),
		'budgets': ((value.budgets as Array<any>).map(GetBuyerGiftFinderOptionResponseDataBudgetsToJSON)),
	};
}
