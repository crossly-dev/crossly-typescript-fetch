export interface GetVaultMarketGradingSignalResponseCta {
	action: string;
	label: string;
	href: string;
	graderSlug: string;
	runId?: string | null;
}
export function GetVaultMarketGradingSignalResponseCtaFromJSON(json: any): GetVaultMarketGradingSignalResponseCta {
	return GetVaultMarketGradingSignalResponseCtaFromJSONTyped(json, false);
}
export function GetVaultMarketGradingSignalResponseCtaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingSignalResponseCta {
	if (json == null) return json;
	return {
		'action': json['action'],
		'label': json['label'],
		'href': json['href'],
		'graderSlug': json['graderSlug'],
		'runId': json['runId'] ?? undefined,
	};
}
export function GetVaultMarketGradingSignalResponseCtaToJSON(value?: GetVaultMarketGradingSignalResponseCta | null): any {
	if (value == null) return value;
	return {
		'action': value.action,
		'label': value.label,
		'href': value.href,
		'graderSlug': value.graderSlug,
		'runId': value.runId,
	};
}
