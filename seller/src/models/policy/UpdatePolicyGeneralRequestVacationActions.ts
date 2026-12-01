export interface UpdatePolicyGeneralRequestVacationActions {
	closeShop?: boolean;
	pauseAutomations?: boolean;
	autoReply?: boolean;
	pushToMarketplaces?: boolean;
}
export function UpdatePolicyGeneralRequestVacationActionsFromJSON(json: any): UpdatePolicyGeneralRequestVacationActions {
	return UpdatePolicyGeneralRequestVacationActionsFromJSONTyped(json, false);
}
export function UpdatePolicyGeneralRequestVacationActionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyGeneralRequestVacationActions {
	if (json == null) return json;
	return {
		'closeShop': json['closeShop'] ?? undefined,
		'pauseAutomations': json['pauseAutomations'] ?? undefined,
		'autoReply': json['autoReply'] ?? undefined,
		'pushToMarketplaces': json['pushToMarketplaces'] ?? undefined,
	};
}
export function UpdatePolicyGeneralRequestVacationActionsToJSON(value?: UpdatePolicyGeneralRequestVacationActions | null): any {
	if (value == null) return value;
	return {
		'closeShop': value.closeShop,
		'pauseAutomations': value.pauseAutomations,
		'autoReply': value.autoReply,
		'pushToMarketplaces': value.pushToMarketplaces,
	};
}
