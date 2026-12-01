import { exists } from '../../runtime.ts';
import { GetVaultMarketSharePreviewResponseTerms, GetVaultMarketSharePreviewResponseTermsFromJSON, GetVaultMarketSharePreviewResponseTermsToJSON } from './GetVaultMarketSharePreviewResponseTerms.ts';
export interface GetVaultMarketSharePreviewResponse {
	eligible: boolean;
	problems: Array<string>;
	markCents?: number | null;
	markQuality?: string | null;
	tier?: string | null;
	terms?: GetVaultMarketSharePreviewResponseTerms | null;
	termsProblem?: string | null;
	venue: GetVaultMarketSharePreviewResponseVenueEnum;
}
export enum GetVaultMarketSharePreviewResponseVenueEnum {
	Self = 'self',
	Partner = 'partner',
	Paper = 'paper'
}
export function GetVaultMarketSharePreviewResponseFromJSON(json: any): GetVaultMarketSharePreviewResponse {
	return GetVaultMarketSharePreviewResponseFromJSONTyped(json, false);
}
export function GetVaultMarketSharePreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSharePreviewResponse {
	if (json == null) return json;
	return {
		'eligible': json['eligible'],
		'problems': json['problems'],
		'markCents': json['markCents'] ?? undefined,
		'markQuality': json['markQuality'] ?? undefined,
		'tier': json['tier'] ?? undefined,
		'terms': !exists(json, 'terms') ? undefined : GetVaultMarketSharePreviewResponseTermsFromJSON(json['terms']),
		'termsProblem': json['termsProblem'] ?? undefined,
		'venue': json['venue'],
	};
}
export function GetVaultMarketSharePreviewResponseToJSON(value?: GetVaultMarketSharePreviewResponse | null): any {
	if (value == null) return value;
	return {
		'eligible': value.eligible,
		'problems': value.problems,
		'markCents': value.markCents,
		'markQuality': value.markQuality,
		'tier': value.tier,
		'terms': GetVaultMarketSharePreviewResponseTermsToJSON(value.terms),
		'termsProblem': value.termsProblem,
		'venue': value.venue,
	};
}
