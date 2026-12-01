import { GetVaultMarketMmResponseRulesLpCoverageBps, GetVaultMarketMmResponseRulesLpCoverageBpsFromJSON, GetVaultMarketMmResponseRulesLpCoverageBpsToJSON } from './GetVaultMarketMmResponseRulesLpCoverageBps.ts';
import { GetVaultMarketMmResponseRulesSpreadCapBps, GetVaultMarketMmResponseRulesSpreadCapBpsFromJSON, GetVaultMarketMmResponseRulesSpreadCapBpsToJSON } from './GetVaultMarketMmResponseRulesSpreadCapBps.ts';
export interface GetVaultMarketMmResponseRules {
	spreadCapBps: GetVaultMarketMmResponseRulesSpreadCapBps;
	dmmUptimeBps: GetVaultMarketMmResponseRulesSpreadCapBps;
	lpCoverageBps: GetVaultMarketMmResponseRulesLpCoverageBps;
	rfqAnswerSeconds: number;
	rfqAnswerRateBps: number;
}
export function GetVaultMarketMmResponseRulesFromJSON(json: any): GetVaultMarketMmResponseRules {
	return GetVaultMarketMmResponseRulesFromJSONTyped(json, false);
}
export function GetVaultMarketMmResponseRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmResponseRules {
	if (json == null) return json;
	return {
		'spreadCapBps': GetVaultMarketMmResponseRulesSpreadCapBpsFromJSON(json['spreadCapBps']),
		'dmmUptimeBps': GetVaultMarketMmResponseRulesSpreadCapBpsFromJSON(json['dmmUptimeBps']),
		'lpCoverageBps': GetVaultMarketMmResponseRulesLpCoverageBpsFromJSON(json['lpCoverageBps']),
		'rfqAnswerSeconds': json['rfqAnswerSeconds'],
		'rfqAnswerRateBps': json['rfqAnswerRateBps'],
	};
}
export function GetVaultMarketMmResponseRulesToJSON(value?: GetVaultMarketMmResponseRules | null): any {
	if (value == null) return value;
	return {
		'spreadCapBps': GetVaultMarketMmResponseRulesSpreadCapBpsToJSON(value.spreadCapBps),
		'dmmUptimeBps': GetVaultMarketMmResponseRulesSpreadCapBpsToJSON(value.dmmUptimeBps),
		'lpCoverageBps': GetVaultMarketMmResponseRulesLpCoverageBpsToJSON(value.lpCoverageBps),
		'rfqAnswerSeconds': value.rfqAnswerSeconds,
		'rfqAnswerRateBps': value.rfqAnswerRateBps,
	};
}
