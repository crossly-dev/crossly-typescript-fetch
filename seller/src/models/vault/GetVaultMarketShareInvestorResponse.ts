import { exists } from '../../runtime.ts';
import { GetVaultMarketShareInvestorResponseInvestor, GetVaultMarketShareInvestorResponseInvestorFromJSON, GetVaultMarketShareInvestorResponseInvestorToJSON } from './GetVaultMarketShareInvestorResponseInvestor.ts';
export interface GetVaultMarketShareInvestorResponse {
	venue: GetVaultMarketShareInvestorResponseVenueEnum;
	live: boolean;
	missing: Array<string>;
	termsVersion?: string | null;
	investor?: GetVaultMarketShareInvestorResponseInvestor | null;
	regANote: string;
}
export enum GetVaultMarketShareInvestorResponseVenueEnum {
	Self = 'self',
	Partner = 'partner',
	Paper = 'paper'
}
export function GetVaultMarketShareInvestorResponseFromJSON(json: any): GetVaultMarketShareInvestorResponse {
	return GetVaultMarketShareInvestorResponseFromJSONTyped(json, false);
}
export function GetVaultMarketShareInvestorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareInvestorResponse {
	if (json == null) return json;
	return {
		'venue': json['venue'],
		'live': json['live'],
		'missing': json['missing'],
		'termsVersion': json['termsVersion'] ?? undefined,
		'investor': !exists(json, 'investor') ? undefined : GetVaultMarketShareInvestorResponseInvestorFromJSON(json['investor']),
		'regANote': json['regANote'],
	};
}
export function GetVaultMarketShareInvestorResponseToJSON(value?: GetVaultMarketShareInvestorResponse | null): any {
	if (value == null) return value;
	return {
		'venue': value.venue,
		'live': value.live,
		'missing': value.missing,
		'termsVersion': value.termsVersion,
		'investor': GetVaultMarketShareInvestorResponseInvestorToJSON(value.investor),
		'regANote': value.regANote,
	};
}
