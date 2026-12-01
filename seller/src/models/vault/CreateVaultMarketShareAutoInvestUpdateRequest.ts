import { exists } from '../../runtime.ts';
import { SeriesIdWeightBps, SeriesIdWeightBpsFromJSON, SeriesIdWeightBpsToJSON } from '../common/SeriesIdWeightBps.ts';
export interface CreateVaultMarketShareAutoInvestUpdateRequest {
	amountCents?: number | null;
	every?: CreateVaultMarketShareAutoInvestUpdateRequestEveryEnum;
	seriesIds?: Array<string> | null;
	targets?: Array<SeriesIdWeightBps> | null;
	maxPremiumBps?: number | null;
	rebalance?: boolean | null;
	status?: CreateVaultMarketShareAutoInvestUpdateRequestStatusEnum;
}
export enum CreateVaultMarketShareAutoInvestUpdateRequestEveryEnum {
	Weekly = 'weekly',
	Monthly = 'monthly'
}/**
*/
export enum CreateVaultMarketShareAutoInvestUpdateRequestStatusEnum {
	Active = 'active',
	Paused = 'paused',
	Cancelled = 'cancelled'
}
export function CreateVaultMarketShareAutoInvestUpdateRequestFromJSON(json: any): CreateVaultMarketShareAutoInvestUpdateRequest {
	return CreateVaultMarketShareAutoInvestUpdateRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareAutoInvestUpdateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareAutoInvestUpdateRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'] ?? undefined,
		'every': json['every'] ?? undefined,
		'seriesIds': json['seriesIds'] ?? undefined,
		'targets': !exists(json, 'targets') ? undefined : (json['targets'] === null ? null : (json['targets'] as Array<any>).map(SeriesIdWeightBpsFromJSON)),
		'maxPremiumBps': json['maxPremiumBps'] ?? undefined,
		'rebalance': json['rebalance'] ?? undefined,
		'status': json['status'] ?? undefined,
	};
}
export function CreateVaultMarketShareAutoInvestUpdateRequestToJSON(value?: CreateVaultMarketShareAutoInvestUpdateRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
		'every': value.every,
		'seriesIds': value.seriesIds,
		'targets': value.targets === undefined ? undefined : (value.targets === null ? null : (value.targets as Array<any>).map(SeriesIdWeightBpsToJSON)),
		'maxPremiumBps': value.maxPremiumBps,
		'rebalance': value.rebalance,
		'status': value.status,
	};
}
