import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketValuationStatementResponseUnitsLastTrade,
  CreateVaultMarketValuationStatementResponseUnitsLastTradeFromJSON,
  CreateVaultMarketValuationStatementResponseUnitsLastTradeFromJSONTyped,
  CreateVaultMarketValuationStatementResponseUnitsLastTradeToJSON,
} from './CreateVaultMarketValuationStatementResponseUnitsLastTrade.ts';

export interface CreateVaultMarketValuationStatementResponseUnits {
  vaultItemId: string;
  receiptNo?: string | null;
  bookKey: string;
  title: string;
  categoryName?: string | null;
  condition: string;
  /**
   * "PSA 10"; null = ungraded.
   */
  grade?: string | null;
  grader?: string | null;
  certNo?: string | null;
  /**
   * The mark for the statement day (or the newest within 90 days before it); null = no mark.
   */
  markCents?: number | null;
  markQuality: CreateVaultMarketValuationStatementResponseUnitsMarkQualityEnum;
  markDay?: string | null;
  lastTrade?: CreateVaultMarketValuationStatementResponseUnitsLastTrade | null;
  /**
   * What the statement counts the unit at: the mark, or null when it has none.
   */
  valueCents?: number | null;
  pledged: boolean;
  /**
   * The value the vault's own policy carries for the unit while in custody, if recorded.
   */
  vaultInsuredCents?: number | null;
}

export enum CreateVaultMarketValuationStatementResponseUnitsMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function CreateVaultMarketValuationStatementResponseUnitsFromJSON(json: any): CreateVaultMarketValuationStatementResponseUnits {
  return CreateVaultMarketValuationStatementResponseUnitsFromJSONTyped(json, false);
}

export function CreateVaultMarketValuationStatementResponseUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseUnits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'receiptNo': !exists(json, 'receiptNo') ? undefined : json['receiptNo'],
    'bookKey': json['bookKey'],
    'title': json['title'],
    'categoryName': !exists(json, 'categoryName') ? undefined : json['categoryName'],
    'condition': json['condition'],
    'grade': !exists(json, 'grade') ? undefined : json['grade'],
    'grader': !exists(json, 'grader') ? undefined : json['grader'],
    'certNo': !exists(json, 'certNo') ? undefined : json['certNo'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markQuality': json['markQuality'],
    'markDay': !exists(json, 'markDay') ? undefined : json['markDay'],
    'lastTrade': !exists(json, 'lastTrade') ? undefined : CreateVaultMarketValuationStatementResponseUnitsLastTradeFromJSON(json['lastTrade']),
    'valueCents': !exists(json, 'valueCents') ? undefined : json['valueCents'],
    'pledged': json['pledged'],
    'vaultInsuredCents': !exists(json, 'vaultInsuredCents') ? undefined : json['vaultInsuredCents'],
  };
}

export function CreateVaultMarketValuationStatementResponseUnitsToJSON(value?: CreateVaultMarketValuationStatementResponseUnits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'receiptNo': value.receiptNo,
    'bookKey': value.bookKey,
    'title': value.title,
    'categoryName': value.categoryName,
    'condition': value.condition,
    'grade': value.grade,
    'grader': value.grader,
    'certNo': value.certNo,
    'markCents': value.markCents,
    'markQuality': value.markQuality,
    'markDay': value.markDay,
    'lastTrade': CreateVaultMarketValuationStatementResponseUnitsLastTradeToJSON(value.lastTrade),
    'valueCents': value.valueCents,
    'pledged': value.pledged,
    'vaultInsuredCents': value.vaultInsuredCents,
  };
}

