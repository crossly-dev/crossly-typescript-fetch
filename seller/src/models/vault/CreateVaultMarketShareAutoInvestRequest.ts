import { exists } from '../../runtime.ts';
import { SeriesIdWeightBps, SeriesIdWeightBpsFromJSON, SeriesIdWeightBpsToJSON } from '../common/SeriesIdWeightBps.ts';
export interface CreateVaultMarketShareAutoInvestRequest {
	amountCents: number;
	every: CreateVaultMarketShareAutoInvestRequestEveryEnum;
	seriesIds?: Array<string> | null;
	targets?: Array<SeriesIdWeightBps> | null;
	basketId?: any | null;
	maxPremiumBps?: number | null;
	rebalance?: boolean | null;
	practice?: boolean | null;
	startAt?: any | null;
	requestId?: any | null;
}
export enum CreateVaultMarketShareAutoInvestRequestEveryEnum {
	Weekly = 'weekly',
	Monthly = 'monthly'
}
export function CreateVaultMarketShareAutoInvestRequestFromJSON(json: any): CreateVaultMarketShareAutoInvestRequest {
	return CreateVaultMarketShareAutoInvestRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareAutoInvestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareAutoInvestRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'],
		'every': json['every'],
		'seriesIds': json['seriesIds'] ?? undefined,
		'targets': !exists(json, 'targets') ? undefined : (json['targets'] === null ? null : (json['targets'] as Array<any>).map(SeriesIdWeightBpsFromJSON)),
		'basketId': json['basketId'] ?? undefined,
		'maxPremiumBps': json['maxPremiumBps'] ?? undefined,
		'rebalance': json['rebalance'] ?? undefined,
		'practice': json['practice'] ?? undefined,
		'startAt': json['startAt'] ?? undefined,
		'requestId': json['requestId'] ?? undefined,
	};
}
export function CreateVaultMarketShareAutoInvestRequestToJSON(value?: CreateVaultMarketShareAutoInvestRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
		'every': value.every,
		'seriesIds': value.seriesIds,
		'targets': value.targets === undefined ? undefined : (value.targets === null ? null : (value.targets as Array<any>).map(SeriesIdWeightBpsToJSON)),
		'basketId': value.basketId,
		'maxPremiumBps': value.maxPremiumBps,
		'rebalance': value.rebalance,
		'practice': value.practice,
		'startAt': value.startAt,
		'requestId': value.requestId,
	};
}
