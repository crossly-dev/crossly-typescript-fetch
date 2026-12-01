export interface GetProfileResponseDataDraftPrivacy {
	basis: GetProfileResponseDataDraftPrivacyBasisEnum;
	hideZeroStats: boolean;
	/** Sold comps; the buyer is NEVER shown. */
	recentSalesShowPrice: boolean;
}
export enum GetProfileResponseDataDraftPrivacyBasisEnum {
	All = 'all',
	Verified = 'verified'
}
export function GetProfileResponseDataDraftPrivacyFromJSON(json: any): GetProfileResponseDataDraftPrivacy {
	return GetProfileResponseDataDraftPrivacyFromJSONTyped(json, false);
}
export function GetProfileResponseDataDraftPrivacyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseDataDraftPrivacy {
	if (json == null) return json;
	return {
		'basis': json['basis'],
		'hideZeroStats': json['hideZeroStats'],
		'recentSalesShowPrice': json['recentSalesShowPrice'],
	};
}
export function GetProfileResponseDataDraftPrivacyToJSON(value?: GetProfileResponseDataDraftPrivacy | null): any {
	if (value == null) return value;
	return {
		'basis': value.basis,
		'hideZeroStats': value.hideZeroStats,
		'recentSalesShowPrice': value.recentSalesShowPrice,
	};
}
