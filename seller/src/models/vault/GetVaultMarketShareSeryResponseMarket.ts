import { GetVaultMarketShareSeryResponseMarketIndicative, GetVaultMarketShareSeryResponseMarketIndicativeFromJSON, GetVaultMarketShareSeryResponseMarketIndicativeToJSON } from './GetVaultMarketShareSeryResponseMarketIndicative.ts';
import { GetVaultMarketShareSeryResponseMarketTrading, GetVaultMarketShareSeryResponseMarketTradingFromJSON, GetVaultMarketShareSeryResponseMarketTradingToJSON } from './GetVaultMarketShareSeryResponseMarketTrading.ts';
import { ListVaultMarketShareSeryAppraisalsItem, ListVaultMarketShareSeryAppraisalsItemFromJSON, ListVaultMarketShareSeryAppraisalsItemToJSON } from './ListVaultMarketShareSeryAppraisalsItem.ts';
export interface GetVaultMarketShareSeryResponseMarket {
	trading: GetVaultMarketShareSeryResponseMarketTrading;
	indicative: GetVaultMarketShareSeryResponseMarketIndicative;
	holderCount: number;
	appraisals: Array<ListVaultMarketShareSeryAppraisalsItem>;
}
export function GetVaultMarketShareSeryResponseMarketFromJSON(json: any): GetVaultMarketShareSeryResponseMarket {
	return GetVaultMarketShareSeryResponseMarketFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryResponseMarketFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseMarket {
	if (json == null) return json;
	return {
		'trading': GetVaultMarketShareSeryResponseMarketTradingFromJSON(json['trading']),
		'indicative': GetVaultMarketShareSeryResponseMarketIndicativeFromJSON(json['indicative']),
		'holderCount': json['holderCount'],
		'appraisals': ((json['appraisals'] as Array<any>).map(ListVaultMarketShareSeryAppraisalsItemFromJSON)),
	};
}
export function GetVaultMarketShareSeryResponseMarketToJSON(value?: GetVaultMarketShareSeryResponseMarket | null): any {
	if (value == null) return value;
	return {
		'trading': GetVaultMarketShareSeryResponseMarketTradingToJSON(value.trading),
		'indicative': GetVaultMarketShareSeryResponseMarketIndicativeToJSON(value.indicative),
		'holderCount': value.holderCount,
		'appraisals': ((value.appraisals as Array<any>).map(ListVaultMarketShareSeryAppraisalsItemToJSON)),
	};
}
