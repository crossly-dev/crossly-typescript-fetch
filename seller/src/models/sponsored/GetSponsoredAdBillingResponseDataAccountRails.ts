import { GetSponsoredAdBillingResponseDataAccountRailsEffectiveItem, GetSponsoredAdBillingResponseDataAccountRailsEffectiveItemFromJSON, GetSponsoredAdBillingResponseDataAccountRailsEffectiveItemToJSON } from './GetSponsoredAdBillingResponseDataAccountRailsEffectiveItem.ts';
export interface GetSponsoredAdBillingResponseDataAccountRails {
	setting: GetSponsoredAdBillingResponseDataAccountRailsSettingEnum;
	cbxLive: boolean;
	preference: GetSponsoredAdBillingResponseDataAccountRailsPreferenceEnum;
	effective: Array<GetSponsoredAdBillingResponseDataAccountRailsEffectiveItem>;
	showCbxNotLive: boolean;
}
export enum GetSponsoredAdBillingResponseDataAccountRailsSettingEnum {
	Both = 'both',
	CbxOnly = 'cbx_only',
	CashOnly = 'cash_only'
}/**
*/
export enum GetSponsoredAdBillingResponseDataAccountRailsPreferenceEnum {
	CashFirst = 'cash_first',
	CbxFirst = 'cbx_first'
}
export function GetSponsoredAdBillingResponseDataAccountRailsFromJSON(json: any): GetSponsoredAdBillingResponseDataAccountRails {
	return GetSponsoredAdBillingResponseDataAccountRailsFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingResponseDataAccountRailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataAccountRails {
	if (json == null) return json;
	return {
		'setting': json['setting'],
		'cbxLive': json['cbxLive'],
		'preference': json['preference'],
		'effective': ((json['effective'] as Array<any>).map(GetSponsoredAdBillingResponseDataAccountRailsEffectiveItemFromJSON)),
		'showCbxNotLive': json['showCbxNotLive'],
	};
}
export function GetSponsoredAdBillingResponseDataAccountRailsToJSON(value?: GetSponsoredAdBillingResponseDataAccountRails | null): any {
	if (value == null) return value;
	return {
		'setting': value.setting,
		'cbxLive': value.cbxLive,
		'preference': value.preference,
		'effective': ((value.effective as Array<any>).map(GetSponsoredAdBillingResponseDataAccountRailsEffectiveItemToJSON)),
		'showCbxNotLive': value.showCbxNotLive,
	};
}
