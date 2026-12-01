export interface UpdateStorefrontSettingResponseDataPolicySource {
	shipping: UpdateStorefrontSettingResponseDataPolicySourceShippingEnum;
	_return: UpdateStorefrontSettingResponseDataPolicySourceReturnEnum;
	payment: UpdateStorefrontSettingResponseDataPolicySourcePaymentEnum;
}
export enum UpdateStorefrontSettingResponseDataPolicySourceShippingEnum {
	Shared = 'shared',
	Own = 'own'
}/**
*/
export enum UpdateStorefrontSettingResponseDataPolicySourceReturnEnum {
	Shared = 'shared',
	Own = 'own'
}/**
*/
export enum UpdateStorefrontSettingResponseDataPolicySourcePaymentEnum {
	Shared = 'shared',
	Own = 'own'
}
export function UpdateStorefrontSettingResponseDataPolicySourceFromJSON(json: any): UpdateStorefrontSettingResponseDataPolicySource {
	return UpdateStorefrontSettingResponseDataPolicySourceFromJSONTyped(json, false);
}
export function UpdateStorefrontSettingResponseDataPolicySourceFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontSettingResponseDataPolicySource {
	if (json == null) return json;
	return {
		'shipping': json['shipping'],
		'_return': json['return'],
		'payment': json['payment'],
	};
}
export function UpdateStorefrontSettingResponseDataPolicySourceToJSON(value?: UpdateStorefrontSettingResponseDataPolicySource | null): any {
	if (value == null) return value;
	return {
		'shipping': value.shipping,
		'return': value._return,
		'payment': value.payment,
	};
}
