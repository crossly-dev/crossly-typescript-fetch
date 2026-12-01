import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSONTyped,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON,
} from './CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount.ts';
import {
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibility,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibilityFromJSON,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibilityFromJSONTyped,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibilityToJSON,
} from './CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibility.ts';
import {
  ListVaultMarketGradeToVaultItemGatesGradingRuns,
  ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON,
  ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSONTyped,
  ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON,
} from './ListVaultMarketGradeToVaultItemGatesGradingRuns.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enrolled': json['enrolled'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'statusReason': !exists(json, 'statusReason') ? undefined : json['statusReason'],
    'enrolledAt': !exists(json, 'enrolledAt') ? undefined : json['enrolledAt'],
    'monitoringEvidencedAt': !exists(json, 'monitoringEvidencedAt') ? undefined : json['monitoringEvidencedAt'],
    'eligibility': CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibilityFromJSON(json['eligibility']),
    'preview': !exists(json, 'preview') ? undefined : json['preview'],
    'current': json['current'],
    'account': CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON(json['account']),
    'gate': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['gate']),
    'label': json['label'],
    'policy': json['policy'],
    'canManage': json['canManage'],
  };
}

export function CreateVaultMarketPortfolioMarginEnrollResponseToJSON(value?: CreateVaultMarketPortfolioMarginEnrollResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

