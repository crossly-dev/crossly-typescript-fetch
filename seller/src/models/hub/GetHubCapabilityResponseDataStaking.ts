export interface GetHubCapabilityResponseDataStaking {
	/** Staker deposits are open (the pool is live and an operator opened staker shares). */
	live: boolean;
	/** The person holds a pool position (shown even while deposits are closed). */
	hasPosition: boolean;
	/** Why staking is closed; null when open. */
	message?: string | null;
}
export function GetHubCapabilityResponseDataStakingFromJSON(json: any): GetHubCapabilityResponseDataStaking {
	return GetHubCapabilityResponseDataStakingFromJSONTyped(json, false);
}
export function GetHubCapabilityResponseDataStakingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubCapabilityResponseDataStaking {
	if (json == null) return json;
	return {
		'live': json['live'],
		'hasPosition': json['hasPosition'],
		'message': json['message'] ?? undefined,
	};
}
export function GetHubCapabilityResponseDataStakingToJSON(value?: GetHubCapabilityResponseDataStaking | null): any {
	if (value == null) return value;
	return {
		'live': value.live,
		'hasPosition': value.hasPosition,
		'message': value.message,
	};
}
