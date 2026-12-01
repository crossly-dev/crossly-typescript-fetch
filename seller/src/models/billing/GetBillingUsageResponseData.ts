import { exists } from '../../runtime.ts';
import { GetBillingUsageResponseDataLimits, GetBillingUsageResponseDataLimitsFromJSON, GetBillingUsageResponseDataLimitsToJSON } from './GetBillingUsageResponseDataLimits.ts';
export interface GetBillingUsageResponseData {
	storefrontId?: string;
	tier?: GetBillingUsageResponseDataTierEnum;
	status?: string;
	interval?: GetBillingUsageResponseDataIntervalEnum;
	grandfathered?: boolean;
	pooled?: boolean;
	coveredStoreCount?: number;
	currentPeriodEnd?: Date | null;
	cancelAtPeriodEnd?: boolean;
	limits?: Array<GetBillingUsageResponseDataLimits>;
}
export enum GetBillingUsageResponseDataTierEnum {
	Free = 'free',
	Starter = 'starter',
	Pro = 'pro',
	Business = 'business',
	Scale = 'scale'
}/**
*/
export enum GetBillingUsageResponseDataIntervalEnum {
	Month = 'month',
	Year = 'year'
}
export function GetBillingUsageResponseDataFromJSON(json: any): GetBillingUsageResponseData {
	return GetBillingUsageResponseDataFromJSONTyped(json, false);
}
export function GetBillingUsageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBillingUsageResponseData {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'] ?? undefined,
		'tier': json['tier'] ?? undefined,
		'status': json['status'] ?? undefined,
		'interval': json['interval'] ?? undefined,
		'grandfathered': json['grandfathered'] ?? undefined,
		'pooled': json['pooled'] ?? undefined,
		'coveredStoreCount': json['coveredStoreCount'] ?? undefined,
		'currentPeriodEnd': !exists(json, 'currentPeriodEnd') ? undefined : (json['currentPeriodEnd'] === null ? null : new Date(json['currentPeriodEnd'])),
		'cancelAtPeriodEnd': json['cancelAtPeriodEnd'] ?? undefined,
		'limits': !exists(json, 'limits') ? undefined : ((json['limits'] as Array<any>).map(GetBillingUsageResponseDataLimitsFromJSON)),
	};
}
export function GetBillingUsageResponseDataToJSON(value?: GetBillingUsageResponseData | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
		'tier': value.tier,
		'status': value.status,
		'interval': value.interval,
		'grandfathered': value.grandfathered,
		'pooled': value.pooled,
		'coveredStoreCount': value.coveredStoreCount,
		'currentPeriodEnd': value.currentPeriodEnd === undefined ? undefined : (value.currentPeriodEnd === null ? null : value.currentPeriodEnd.toISOString()),
		'cancelAtPeriodEnd': value.cancelAtPeriodEnd,
		'limits': value.limits === undefined ? undefined : ((value.limits as Array<any>).map(GetBillingUsageResponseDataLimitsToJSON)),
	};
}
