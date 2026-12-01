import { exists } from '../../runtime.ts';
import { GetVaultMarketPredictionLimitResponseHold, GetVaultMarketPredictionLimitResponseHoldFromJSON, GetVaultMarketPredictionLimitResponseHoldToJSON } from './GetVaultMarketPredictionLimitResponseHold.ts';
import { GetVaultMarketPredictionLimitResponsePending, GetVaultMarketPredictionLimitResponsePendingFromJSON, GetVaultMarketPredictionLimitResponsePendingToJSON } from './GetVaultMarketPredictionLimitResponsePending.ts';
export interface GetVaultMarketPredictionLimitResponse {
	/** Cents a day the user may lose (realised + fees + cost of contracts bought); null = none set. */
	dailyLossLimitCents?: number | null;
	/** Excluded until (ISO); 'forever' = permanent until a raise after the delay. */
	excludedUntil?: string | null;
	pending?: GetVaultMarketPredictionLimitResponsePending | null;
	hold?: GetVaultMarketPredictionLimitResponseHold | null;
}
export function GetVaultMarketPredictionLimitResponseFromJSON(json: any): GetVaultMarketPredictionLimitResponse {
	return GetVaultMarketPredictionLimitResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionLimitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionLimitResponse {
	if (json == null) return json;
	return {
		'dailyLossLimitCents': json['dailyLossLimitCents'] ?? undefined,
		'excludedUntil': json['excludedUntil'] ?? undefined,
		'pending': !exists(json, 'pending') ? undefined : GetVaultMarketPredictionLimitResponsePendingFromJSON(json['pending']),
		'hold': !exists(json, 'hold') ? undefined : GetVaultMarketPredictionLimitResponseHoldFromJSON(json['hold']),
	};
}
export function GetVaultMarketPredictionLimitResponseToJSON(value?: GetVaultMarketPredictionLimitResponse | null): any {
	if (value == null) return value;
	return {
		'dailyLossLimitCents': value.dailyLossLimitCents,
		'excludedUntil': value.excludedUntil,
		'pending': GetVaultMarketPredictionLimitResponsePendingToJSON(value.pending),
		'hold': GetVaultMarketPredictionLimitResponseHoldToJSON(value.hold),
	};
}
