import { exists } from '../../runtime.ts';
import { UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem, UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemFromJSON, UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemToJSON } from './UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem.ts';
export interface UpdateStorefrontShippingRequestShippingPolicyInternational {
	costType: UpdateStorefrontShippingRequestShippingPolicyInternationalCostTypeEnum;
	flatRateCents?: number;
	additionalItemCents?: number;
	carriers?: Array<UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem>;
	excludedRegions?: Array<string>;
	enabled?: boolean;
	shipsTo?: any | null;
	excludes?: Array<string>;
	services?: Array<{ [key: string]: any; }>;
	importChargesNote?: boolean;
}
export enum UpdateStorefrontShippingRequestShippingPolicyInternationalCostTypeEnum {
	Free = 'free',
	Flat = 'flat',
	NotOffered = 'not_offered',
	Calculated = 'calculated'
}
export function UpdateStorefrontShippingRequestShippingPolicyInternationalFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyInternational {
	return UpdateStorefrontShippingRequestShippingPolicyInternationalFromJSONTyped(json, false);
}
export function UpdateStorefrontShippingRequestShippingPolicyInternationalFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyInternational {
	if (json == null) return json;
	return {
		'costType': json['costType'],
		'flatRateCents': json['flatRateCents'] ?? undefined,
		'additionalItemCents': json['additionalItemCents'] ?? undefined,
		'carriers': !exists(json, 'carriers') ? undefined : ((json['carriers'] as Array<any>).map(UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemFromJSON)),
		'excludedRegions': json['excludedRegions'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
		'shipsTo': json['shipsTo'] ?? undefined,
		'excludes': json['excludes'] ?? undefined,
		'services': json['services'] ?? undefined,
		'importChargesNote': json['importChargesNote'] ?? undefined,
	};
}
export function UpdateStorefrontShippingRequestShippingPolicyInternationalToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyInternational | null): any {
	if (value == null) return value;
	return {
		'costType': value.costType,
		'flatRateCents': value.flatRateCents,
		'additionalItemCents': value.additionalItemCents,
		'carriers': value.carriers === undefined ? undefined : ((value.carriers as Array<any>).map(UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemToJSON)),
		'excludedRegions': value.excludedRegions,
		'enabled': value.enabled,
		'shipsTo': value.shipsTo,
		'excludes': value.excludes,
		'services': value.services,
		'importChargesNote': value.importChargesNote,
	};
}
