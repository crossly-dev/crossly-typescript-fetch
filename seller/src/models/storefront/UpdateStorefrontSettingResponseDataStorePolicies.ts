import { UpdateStorefrontSettingResponseDataStorePoliciesShipping, UpdateStorefrontSettingResponseDataStorePoliciesShippingFromJSON, UpdateStorefrontSettingResponseDataStorePoliciesShippingToJSON } from './UpdateStorefrontSettingResponseDataStorePoliciesShipping.ts';
export interface UpdateStorefrontSettingResponseDataStorePolicies {
	shipping: UpdateStorefrontSettingResponseDataStorePoliciesShipping;
	_return: UpdateStorefrontSettingResponseDataStorePoliciesShipping;
	payment: UpdateStorefrontSettingResponseDataStorePoliciesShipping;
}
export function UpdateStorefrontSettingResponseDataStorePoliciesFromJSON(json: any): UpdateStorefrontSettingResponseDataStorePolicies {
	return UpdateStorefrontSettingResponseDataStorePoliciesFromJSONTyped(json, false);
}
export function UpdateStorefrontSettingResponseDataStorePoliciesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontSettingResponseDataStorePolicies {
	if (json == null) return json;
	return {
		'shipping': UpdateStorefrontSettingResponseDataStorePoliciesShippingFromJSON(json['shipping']),
		'_return': UpdateStorefrontSettingResponseDataStorePoliciesShippingFromJSON(json['return']),
		'payment': UpdateStorefrontSettingResponseDataStorePoliciesShippingFromJSON(json['payment']),
	};
}
export function UpdateStorefrontSettingResponseDataStorePoliciesToJSON(value?: UpdateStorefrontSettingResponseDataStorePolicies | null): any {
	if (value == null) return value;
	return {
		'shipping': UpdateStorefrontSettingResponseDataStorePoliciesShippingToJSON(value.shipping),
		'return': UpdateStorefrontSettingResponseDataStorePoliciesShippingToJSON(value._return),
		'payment': UpdateStorefrontSettingResponseDataStorePoliciesShippingToJSON(value.payment),
	};
}
