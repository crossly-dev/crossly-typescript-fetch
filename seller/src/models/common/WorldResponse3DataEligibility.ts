export interface WorldResponse3DataEligibility {
	eligible: boolean;
	playedSeconds: number;
	/** Seconds still to play before a vote counts (0 when eligible). */
	remainingSeconds: number;
}
export function WorldResponse3DataEligibilityFromJSON(json: any): WorldResponse3DataEligibility {
	return WorldResponse3DataEligibilityFromJSONTyped(json, false);
}
export function WorldResponse3DataEligibilityFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldResponse3DataEligibility {
	if (json == null) return json;
	return {
		'eligible': json['eligible'],
		'playedSeconds': json['playedSeconds'],
		'remainingSeconds': json['remainingSeconds'],
	};
}
export function WorldResponse3DataEligibilityToJSON(value?: WorldResponse3DataEligibility | null): any {
	if (value == null) return value;
	return {
		'eligible': value.eligible,
		'playedSeconds': value.playedSeconds,
		'remainingSeconds': value.remainingSeconds,
	};
}
