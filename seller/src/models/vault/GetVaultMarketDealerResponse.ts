import { exists } from '../../runtime.ts';
import { GetVaultMarketDealerResponseDealer, GetVaultMarketDealerResponseDealerFromJSON, GetVaultMarketDealerResponseDealerToJSON } from './GetVaultMarketDealerResponseDealer.ts';
import { ListVaultMarketDealerBandsItem, ListVaultMarketDealerBandsItemFromJSON, ListVaultMarketDealerBandsItemToJSON } from './ListVaultMarketDealerBandsItem.ts';
export interface GetVaultMarketDealerResponse {
	dealer?: GetVaultMarketDealerResponseDealer | null;
	bands: Array<ListVaultMarketDealerBandsItem>;
}
export function GetVaultMarketDealerResponseFromJSON(json: any): GetVaultMarketDealerResponse {
	return GetVaultMarketDealerResponseFromJSONTyped(json, false);
}
export function GetVaultMarketDealerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDealerResponse {
	if (json == null) return json;
	return {
		'dealer': !exists(json, 'dealer') ? undefined : GetVaultMarketDealerResponseDealerFromJSON(json['dealer']),
		'bands': ((json['bands'] as Array<any>).map(ListVaultMarketDealerBandsItemFromJSON)),
	};
}
export function GetVaultMarketDealerResponseToJSON(value?: GetVaultMarketDealerResponse | null): any {
	if (value == null) return value;
	return {
		'dealer': GetVaultMarketDealerResponseDealerToJSON(value.dealer),
		'bands': ((value.bands as Array<any>).map(ListVaultMarketDealerBandsItemToJSON)),
	};
}
