import { GetBuyerVaultMarketShareSeryHistoryResponseAppraisals, GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsFromJSON, GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsToJSON } from './GetBuyerVaultMarketShareSeryHistoryResponseAppraisals.ts';
import { GetBuyerVaultMarketShareSeryResponseMarketIndicative, GetBuyerVaultMarketShareSeryResponseMarketIndicativeFromJSON, GetBuyerVaultMarketShareSeryResponseMarketIndicativeToJSON } from './GetBuyerVaultMarketShareSeryResponseMarketIndicative.ts';
import { GetBuyerVaultMarketShareSeryResponseMarketTrading, GetBuyerVaultMarketShareSeryResponseMarketTradingFromJSON, GetBuyerVaultMarketShareSeryResponseMarketTradingToJSON } from './GetBuyerVaultMarketShareSeryResponseMarketTrading.ts';
export interface GetBuyerVaultMarketShareSeryResponseMarket {
	trading: GetBuyerVaultMarketShareSeryResponseMarketTrading;
	indicative: GetBuyerVaultMarketShareSeryResponseMarketIndicative;
	holderCount: number;
	appraisals: Array<GetBuyerVaultMarketShareSeryHistoryResponseAppraisals>;
}
export function GetBuyerVaultMarketShareSeryResponseMarketFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseMarket {
	return GetBuyerVaultMarketShareSeryResponseMarketFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareSeryResponseMarketFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseMarket {
	if (json == null) return json;
	return {
		'trading': GetBuyerVaultMarketShareSeryResponseMarketTradingFromJSON(json['trading']),
		'indicative': GetBuyerVaultMarketShareSeryResponseMarketIndicativeFromJSON(json['indicative']),
		'holderCount': json['holderCount'],
		'appraisals': ((json['appraisals'] as Array<any>).map(GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsFromJSON)),
	};
}
export function GetBuyerVaultMarketShareSeryResponseMarketToJSON(value?: GetBuyerVaultMarketShareSeryResponseMarket | null): any {
	if (value == null) return value;
	return {
		'trading': GetBuyerVaultMarketShareSeryResponseMarketTradingToJSON(value.trading),
		'indicative': GetBuyerVaultMarketShareSeryResponseMarketIndicativeToJSON(value.indicative),
		'holderCount': value.holderCount,
		'appraisals': ((value.appraisals as Array<any>).map(GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsToJSON)),
	};
}
