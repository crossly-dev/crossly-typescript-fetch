import { GetSponsoredAdBillingResponseDataAccount, GetSponsoredAdBillingResponseDataAccountFromJSON, GetSponsoredAdBillingResponseDataAccountToJSON } from './GetSponsoredAdBillingResponseDataAccount.ts';
import { GetSponsoredAdBillingResponseDataCharges, GetSponsoredAdBillingResponseDataChargesFromJSON, GetSponsoredAdBillingResponseDataChargesToJSON } from './GetSponsoredAdBillingResponseDataCharges.ts';
import { GetSponsoredAdBillingResponseDataFunds, GetSponsoredAdBillingResponseDataFundsFromJSON, GetSponsoredAdBillingResponseDataFundsToJSON } from './GetSponsoredAdBillingResponseDataFunds.ts';
import { GetSponsoredAdBillingResponseDataGrants, GetSponsoredAdBillingResponseDataGrantsFromJSON, GetSponsoredAdBillingResponseDataGrantsToJSON } from './GetSponsoredAdBillingResponseDataGrants.ts';
import { GetSponsoredAdBillingResponseDataInvoices, GetSponsoredAdBillingResponseDataInvoicesFromJSON, GetSponsoredAdBillingResponseDataInvoicesToJSON } from './GetSponsoredAdBillingResponseDataInvoices.ts';
export interface GetSponsoredAdBillingResponseData {
	grants: Array<GetSponsoredAdBillingResponseDataGrants>;
	funds: GetSponsoredAdBillingResponseDataFunds;
	account: GetSponsoredAdBillingResponseDataAccount;
	charges: Array<GetSponsoredAdBillingResponseDataCharges>;
	invoices: Array<GetSponsoredAdBillingResponseDataInvoices>;
	boostFeesCents: number;
	topUpPath: string;
}
export function GetSponsoredAdBillingResponseDataFromJSON(json: any): GetSponsoredAdBillingResponseData {
	return GetSponsoredAdBillingResponseDataFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseData {
	if (json == null) return json;
	return {
		'grants': ((json['grants'] as Array<any>).map(GetSponsoredAdBillingResponseDataGrantsFromJSON)),
		'funds': GetSponsoredAdBillingResponseDataFundsFromJSON(json['funds']),
		'account': GetSponsoredAdBillingResponseDataAccountFromJSON(json['account']),
		'charges': ((json['charges'] as Array<any>).map(GetSponsoredAdBillingResponseDataChargesFromJSON)),
		'invoices': ((json['invoices'] as Array<any>).map(GetSponsoredAdBillingResponseDataInvoicesFromJSON)),
		'boostFeesCents': json['boostFeesCents'],
		'topUpPath': json['topUpPath'],
	};
}
export function GetSponsoredAdBillingResponseDataToJSON(value?: GetSponsoredAdBillingResponseData | null): any {
	if (value == null) return value;
	return {
		'grants': ((value.grants as Array<any>).map(GetSponsoredAdBillingResponseDataGrantsToJSON)),
		'funds': GetSponsoredAdBillingResponseDataFundsToJSON(value.funds),
		'account': GetSponsoredAdBillingResponseDataAccountToJSON(value.account),
		'charges': ((value.charges as Array<any>).map(GetSponsoredAdBillingResponseDataChargesToJSON)),
		'invoices': ((value.invoices as Array<any>).map(GetSponsoredAdBillingResponseDataInvoicesToJSON)),
		'boostFeesCents': value.boostFeesCents,
		'topUpPath': value.topUpPath,
	};
}
