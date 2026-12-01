export interface GetVaultMarketP2pLoanResponseAuction {
	payoffNowCents?: number | null;
	phase: GetVaultMarketP2pLoanResponseAuctionPhaseEnum;
	rateBps?: number | null;
	startAprBps?: number | null;
	ceilingBps: number;
	calledAt?: string | null;
	endsAt?: string | null;
	msLeft?: number | null;
}
export enum GetVaultMarketP2pLoanResponseAuctionPhaseEnum {
	None = 'none',
	Running = 'running',
	Ended = 'ended'
}
export function GetVaultMarketP2pLoanResponseAuctionFromJSON(json: any): GetVaultMarketP2pLoanResponseAuction {
	return GetVaultMarketP2pLoanResponseAuctionFromJSONTyped(json, false);
}
export function GetVaultMarketP2pLoanResponseAuctionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pLoanResponseAuction {
	if (json == null) return json;
	return {
		'payoffNowCents': json['payoffNowCents'] ?? undefined,
		'phase': json['phase'],
		'rateBps': json['rateBps'] ?? undefined,
		'startAprBps': json['startAprBps'] ?? undefined,
		'ceilingBps': json['ceilingBps'],
		'calledAt': json['calledAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'msLeft': json['msLeft'] ?? undefined,
	};
}
export function GetVaultMarketP2pLoanResponseAuctionToJSON(value?: GetVaultMarketP2pLoanResponseAuction | null): any {
	if (value == null) return value;
	return {
		'payoffNowCents': value.payoffNowCents,
		'phase': value.phase,
		'rateBps': value.rateBps,
		'startAprBps': value.startAprBps,
		'ceilingBps': value.ceilingBps,
		'calledAt': value.calledAt,
		'endsAt': value.endsAt,
		'msLeft': value.msLeft,
	};
}
