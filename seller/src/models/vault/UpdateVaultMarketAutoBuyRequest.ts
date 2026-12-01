import { UpdateVaultMarketAutoBuyRequestWants, UpdateVaultMarketAutoBuyRequestWantsFromJSON, UpdateVaultMarketAutoBuyRequestWantsToJSON } from './UpdateVaultMarketAutoBuyRequestWants.ts';
export interface UpdateVaultMarketAutoBuyRequest {
	shareBps: number;
	wants: Array<UpdateVaultMarketAutoBuyRequestWants>;
}
export function UpdateVaultMarketAutoBuyRequestFromJSON(json: any): UpdateVaultMarketAutoBuyRequest {
	return UpdateVaultMarketAutoBuyRequestFromJSONTyped(json, false);
}
export function UpdateVaultMarketAutoBuyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketAutoBuyRequest {
	if (json == null) return json;
	return {
		'shareBps': json['shareBps'],
		'wants': ((json['wants'] as Array<any>).map(UpdateVaultMarketAutoBuyRequestWantsFromJSON)),
	};
}
export function UpdateVaultMarketAutoBuyRequestToJSON(value?: UpdateVaultMarketAutoBuyRequest | null): any {
	if (value == null) return value;
	return {
		'shareBps': value.shareBps,
		'wants': ((value.wants as Array<any>).map(UpdateVaultMarketAutoBuyRequestWantsToJSON)),
	};
}
