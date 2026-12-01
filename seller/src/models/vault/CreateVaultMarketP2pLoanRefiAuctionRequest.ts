export interface CreateVaultMarketP2pLoanRefiAuctionRequest {
	startAprBps?: number | null;
	hours?: number | null;
}
export function CreateVaultMarketP2pLoanRefiAuctionRequestFromJSON(json: any): CreateVaultMarketP2pLoanRefiAuctionRequest {
	return CreateVaultMarketP2pLoanRefiAuctionRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketP2pLoanRefiAuctionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketP2pLoanRefiAuctionRequest {
	if (json == null) return json;
	return {
		'startAprBps': json['startAprBps'] ?? undefined,
		'hours': json['hours'] ?? undefined,
	};
}
export function CreateVaultMarketP2pLoanRefiAuctionRequestToJSON(value?: CreateVaultMarketP2pLoanRefiAuctionRequest | null): any {
	if (value == null) return value;
	return {
		'startAprBps': value.startAprBps,
		'hours': value.hours,
	};
}
