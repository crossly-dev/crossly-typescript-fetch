import { exists } from '../../runtime.ts';
import { GetSponsoredAdBillingResponseDataFundsCash, GetSponsoredAdBillingResponseDataFundsCashFromJSON, GetSponsoredAdBillingResponseDataFundsCashToJSON } from './GetSponsoredAdBillingResponseDataFundsCash.ts';
import { GetSponsoredAdBillingResponseDataFundsCbx, GetSponsoredAdBillingResponseDataFundsCbxFromJSON, GetSponsoredAdBillingResponseDataFundsCbxToJSON } from './GetSponsoredAdBillingResponseDataFundsCbx.ts';
import { GetSponsoredAdBillingResponseDataFundsRails, GetSponsoredAdBillingResponseDataFundsRailsFromJSON, GetSponsoredAdBillingResponseDataFundsRailsToJSON } from './GetSponsoredAdBillingResponseDataFundsRails.ts';
export interface GetSponsoredAdBillingResponseDataFunds {
	rails: GetSponsoredAdBillingResponseDataFundsRails;
	cash?: GetSponsoredAdBillingResponseDataFundsCash | null;
	cbx?: GetSponsoredAdBillingResponseDataFundsCbx | null;
	unbilledCents: number;
	availableCents: number;
	snapshotAt?: string | null;
	campaignsWaitingForFunds: number;
	boostFeesCents: number;
}
export function GetSponsoredAdBillingResponseDataFundsFromJSON(json: any): GetSponsoredAdBillingResponseDataFunds {
	return GetSponsoredAdBillingResponseDataFundsFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingResponseDataFundsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataFunds {
	if (json == null) return json;
	return {
		'rails': GetSponsoredAdBillingResponseDataFundsRailsFromJSON(json['rails']),
		'cash': !exists(json, 'cash') ? undefined : GetSponsoredAdBillingResponseDataFundsCashFromJSON(json['cash']),
		'cbx': !exists(json, 'cbx') ? undefined : GetSponsoredAdBillingResponseDataFundsCbxFromJSON(json['cbx']),
		'unbilledCents': json['unbilledCents'],
		'availableCents': json['availableCents'],
		'snapshotAt': json['snapshotAt'] ?? undefined,
		'campaignsWaitingForFunds': json['campaignsWaitingForFunds'],
		'boostFeesCents': json['boostFeesCents'],
	};
}
export function GetSponsoredAdBillingResponseDataFundsToJSON(value?: GetSponsoredAdBillingResponseDataFunds | null): any {
	if (value == null) return value;
	return {
		'rails': GetSponsoredAdBillingResponseDataFundsRailsToJSON(value.rails),
		'cash': GetSponsoredAdBillingResponseDataFundsCashToJSON(value.cash),
		'cbx': GetSponsoredAdBillingResponseDataFundsCbxToJSON(value.cbx),
		'unbilledCents': value.unbilledCents,
		'availableCents': value.availableCents,
		'snapshotAt': value.snapshotAt,
		'campaignsWaitingForFunds': value.campaignsWaitingForFunds,
		'boostFeesCents': value.boostFeesCents,
	};
}
