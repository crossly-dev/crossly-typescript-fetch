import { exists } from '../../runtime.ts';
import { GetSponsoredAdBillingResponseDataFundsCashAutoTopup, GetSponsoredAdBillingResponseDataFundsCashAutoTopupFromJSON, GetSponsoredAdBillingResponseDataFundsCashAutoTopupToJSON } from './GetSponsoredAdBillingResponseDataFundsCashAutoTopup.ts';
import { GetSponsoredAdBillingResponseDataFundsCashPaymentMethod, GetSponsoredAdBillingResponseDataFundsCashPaymentMethodFromJSON, GetSponsoredAdBillingResponseDataFundsCashPaymentMethodToJSON } from './GetSponsoredAdBillingResponseDataFundsCashPaymentMethod.ts';
export interface GetSponsoredAdBillingResponseDataFundsCash {
	balanceCents: number;
	creditCents: number;
	autoTopup: GetSponsoredAdBillingResponseDataFundsCashAutoTopup;
	paymentMethod?: GetSponsoredAdBillingResponseDataFundsCashPaymentMethod | null;
	refundableCents: number;
	refundPolicy: string;
}
export function GetSponsoredAdBillingResponseDataFundsCashFromJSON(json: any): GetSponsoredAdBillingResponseDataFundsCash {
	return GetSponsoredAdBillingResponseDataFundsCashFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingResponseDataFundsCashFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataFundsCash {
	if (json == null) return json;
	return {
		'balanceCents': json['balanceCents'],
		'creditCents': json['creditCents'],
		'autoTopup': GetSponsoredAdBillingResponseDataFundsCashAutoTopupFromJSON(json['autoTopup']),
		'paymentMethod': !exists(json, 'paymentMethod') ? undefined : GetSponsoredAdBillingResponseDataFundsCashPaymentMethodFromJSON(json['paymentMethod']),
		'refundableCents': json['refundableCents'],
		'refundPolicy': json['refundPolicy'],
	};
}
export function GetSponsoredAdBillingResponseDataFundsCashToJSON(value?: GetSponsoredAdBillingResponseDataFundsCash | null): any {
	if (value == null) return value;
	return {
		'balanceCents': value.balanceCents,
		'creditCents': value.creditCents,
		'autoTopup': GetSponsoredAdBillingResponseDataFundsCashAutoTopupToJSON(value.autoTopup),
		'paymentMethod': GetSponsoredAdBillingResponseDataFundsCashPaymentMethodToJSON(value.paymentMethod),
		'refundableCents': value.refundableCents,
		'refundPolicy': value.refundPolicy,
	};
}
