import { GetAdOffsiteResponseDataTerms, GetAdOffsiteResponseDataTermsFromJSON, GetAdOffsiteResponseDataTermsToJSON } from './GetAdOffsiteResponseDataTerms.ts';
export interface GetAdOffsiteResponseData {
	enabled: boolean;
	maxOffsiteShareBps?: number | null;
	minReturnBps?: number | null;
	returnWindowDays?: number | null;
	allowedNetworks?: Array<string> | null;
	autoPausedAt?: string | null;
	autoPausedReason?: string | null;
	optedInAt?: string | null;
	terms: GetAdOffsiteResponseDataTerms;
	networkWired: boolean;
}
export function GetAdOffsiteResponseDataFromJSON(json: any): GetAdOffsiteResponseData {
	return GetAdOffsiteResponseDataFromJSONTyped(json, false);
}
export function GetAdOffsiteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAdOffsiteResponseData {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'maxOffsiteShareBps': json['maxOffsiteShareBps'] ?? undefined,
		'minReturnBps': json['minReturnBps'] ?? undefined,
		'returnWindowDays': json['returnWindowDays'] ?? undefined,
		'allowedNetworks': json['allowedNetworks'] ?? undefined,
		'autoPausedAt': json['autoPausedAt'] ?? undefined,
		'autoPausedReason': json['autoPausedReason'] ?? undefined,
		'optedInAt': json['optedInAt'] ?? undefined,
		'terms': GetAdOffsiteResponseDataTermsFromJSON(json['terms']),
		'networkWired': json['networkWired'],
	};
}
export function GetAdOffsiteResponseDataToJSON(value?: GetAdOffsiteResponseData | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'maxOffsiteShareBps': value.maxOffsiteShareBps,
		'minReturnBps': value.minReturnBps,
		'returnWindowDays': value.returnWindowDays,
		'allowedNetworks': value.allowedNetworks,
		'autoPausedAt': value.autoPausedAt,
		'autoPausedReason': value.autoPausedReason,
		'optedInAt': value.optedInAt,
		'terms': GetAdOffsiteResponseDataTermsToJSON(value.terms),
		'networkWired': value.networkWired,
	};
}
