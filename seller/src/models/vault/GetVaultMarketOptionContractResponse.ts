import { exists } from '../../runtime.ts';
import { CreateVaultMarketOptionQuoteResponseOneOfContract, CreateVaultMarketOptionQuoteResponseOneOfContractFromJSON, CreateVaultMarketOptionQuoteResponseOneOfContractToJSON } from './CreateVaultMarketOptionQuoteResponseOneOfContract.ts';
import { GetVaultMarketOptionContractBookResponse, GetVaultMarketOptionContractBookResponseFromJSON, GetVaultMarketOptionContractBookResponseToJSON } from './GetVaultMarketOptionContractBookResponse.ts';
import { GetVaultMarketOptionContractResponseSettlement, GetVaultMarketOptionContractResponseSettlementFromJSON, GetVaultMarketOptionContractResponseSettlementToJSON } from './GetVaultMarketOptionContractResponseSettlement.ts';
import { ListVaultMarketOptionContractDailyItem, ListVaultMarketOptionContractDailyItemFromJSON, ListVaultMarketOptionContractDailyItemToJSON } from './ListVaultMarketOptionContractDailyItem.ts';
export interface GetVaultMarketOptionContractResponse {
	contract: CreateVaultMarketOptionQuoteResponseOneOfContract;
	book: GetVaultMarketOptionContractBookResponse;
	daily: Array<ListVaultMarketOptionContractDailyItem>;
	settlement?: GetVaultMarketOptionContractResponseSettlement | null;
}
export function GetVaultMarketOptionContractResponseFromJSON(json: any): GetVaultMarketOptionContractResponse {
	return GetVaultMarketOptionContractResponseFromJSONTyped(json, false);
}
export function GetVaultMarketOptionContractResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionContractResponse {
	if (json == null) return json;
	return {
		'contract': CreateVaultMarketOptionQuoteResponseOneOfContractFromJSON(json['contract']),
		'book': GetVaultMarketOptionContractBookResponseFromJSON(json['book']),
		'daily': ((json['daily'] as Array<any>).map(ListVaultMarketOptionContractDailyItemFromJSON)),
		'settlement': !exists(json, 'settlement') ? undefined : GetVaultMarketOptionContractResponseSettlementFromJSON(json['settlement']),
	};
}
export function GetVaultMarketOptionContractResponseToJSON(value?: GetVaultMarketOptionContractResponse | null): any {
	if (value == null) return value;
	return {
		'contract': CreateVaultMarketOptionQuoteResponseOneOfContractToJSON(value.contract),
		'book': GetVaultMarketOptionContractBookResponseToJSON(value.book),
		'daily': ((value.daily as Array<any>).map(ListVaultMarketOptionContractDailyItemToJSON)),
		'settlement': GetVaultMarketOptionContractResponseSettlementToJSON(value.settlement),
	};
}
