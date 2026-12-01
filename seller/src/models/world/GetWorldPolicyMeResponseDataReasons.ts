export interface GetWorldPolicyMeResponseDataReasons {
	canPlay?: string | null;
	canChat?: string | null;
	canUseVoice?: string | null;
	canBuy?: string | null;
	canBuyPaidRandom?: string | null;
	canTrade?: string | null;
	canSeeExternalLinks?: string | null;
	canSeeAds?: string | null;
	canJoinContests?: string | null;
	canViewMature?: string | null;
	canJoinMature?: string | null;
}
export function GetWorldPolicyMeResponseDataReasonsFromJSON(json: any): GetWorldPolicyMeResponseDataReasons {
	return GetWorldPolicyMeResponseDataReasonsFromJSONTyped(json, false);
}
export function GetWorldPolicyMeResponseDataReasonsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPolicyMeResponseDataReasons {
	if (json == null) return json;
	return {
		'canPlay': json['canPlay'] ?? undefined,
		'canChat': json['canChat'] ?? undefined,
		'canUseVoice': json['canUseVoice'] ?? undefined,
		'canBuy': json['canBuy'] ?? undefined,
		'canBuyPaidRandom': json['canBuyPaidRandom'] ?? undefined,
		'canTrade': json['canTrade'] ?? undefined,
		'canSeeExternalLinks': json['canSeeExternalLinks'] ?? undefined,
		'canSeeAds': json['canSeeAds'] ?? undefined,
		'canJoinContests': json['canJoinContests'] ?? undefined,
		'canViewMature': json['canViewMature'] ?? undefined,
		'canJoinMature': json['canJoinMature'] ?? undefined,
	};
}
export function GetWorldPolicyMeResponseDataReasonsToJSON(value?: GetWorldPolicyMeResponseDataReasons | null): any {
	if (value == null) return value;
	return {
		'canPlay': value.canPlay,
		'canChat': value.canChat,
		'canUseVoice': value.canUseVoice,
		'canBuy': value.canBuy,
		'canBuyPaidRandom': value.canBuyPaidRandom,
		'canTrade': value.canTrade,
		'canSeeExternalLinks': value.canSeeExternalLinks,
		'canSeeAds': value.canSeeAds,
		'canJoinContests': value.canJoinContests,
		'canViewMature': value.canViewMature,
		'canJoinMature': value.canJoinMature,
	};
}
