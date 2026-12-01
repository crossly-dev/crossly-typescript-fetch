import { CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount, CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON, CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON } from './CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount.ts';
import { CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibility, CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibilityFromJSON, CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibilityToJSON } from './CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibility.ts';
import { ListVaultMarketGradeToVaultItemGatesGradingRuns, ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON, ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON } from './ListVaultMarketGradeToVaultItemGatesGradingRuns.ts';
export interface CreateVaultMarketPortfolioMarginEnrollResponse {
	enrolled: boolean;
	status?: string | null;
	statusReason?: any | null;
	enrolledAt?: string;
	monitoringEvidencedAt?: string | null;
	eligibility: CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibility;
	preview?: any | null;
	current: any | null;
	account: CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount;
	gate: ListVaultMarketGradeToVaultItemGatesGradingRuns;
	label: string;
	policy: Array<string>;
	canManage: boolean;
}
export function CreateVaultMarketPortfolioMarginEnrollResponseFromJSON(json: any): CreateVaultMarketPortfolioMarginEnrollResponse {
	return CreateVaultMarketPortfolioMarginEnrollResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPortfolioMarginEnrollResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginEnrollResponse {
	if (json == null) return json;
	return {
		'enrolled': json['enrolled'],
		'status': json['status'] ?? undefined,
		'statusReason': json['statusReason'] ?? undefined,
		'enrolledAt': json['enrolledAt'] ?? undefined,
		'monitoringEvidencedAt': json['monitoringEvidencedAt'] ?? undefined,
		'eligibility': CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibilityFromJSON(json['eligibility']),
		'preview': json['preview'] ?? undefined,
		'current': json['current'],
		'account': CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON(json['account']),
		'gate': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['gate']),
		'label': json['label'],
		'policy': json['policy'],
		'canManage': json['canManage'],
	};
}
export function CreateVaultMarketPortfolioMarginEnrollResponseToJSON(value?: CreateVaultMarketPortfolioMarginEnrollResponse | null): any {
	if (value == null) return value;
	return {
		'enrolled': value.enrolled,
		'status': value.status,
		'statusReason': value.statusReason,
		'enrolledAt': value.enrolledAt,
		'monitoringEvidencedAt': value.monitoringEvidencedAt,
		'eligibility': CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibilityToJSON(value.eligibility),
		'preview': value.preview,
		'current': value.current,
		'account': CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON(value.account),
		'gate': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.gate),
		'label': value.label,
		'policy': value.policy,
		'canManage': value.canManage,
	};
}
