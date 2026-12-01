import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketValuationStatementResponseSharesLines,
  CreateVaultMarketValuationStatementResponseSharesLinesFromJSON,
  CreateVaultMarketValuationStatementResponseSharesLinesFromJSONTyped,
  CreateVaultMarketValuationStatementResponseSharesLinesToJSON,
} from './CreateVaultMarketValuationStatementResponseSharesLines.ts';

/**
 * Round 13: Vault Shares held on the day (shares-views.ts shareHoldingsSummary).
 * Valued at the last share price: an implied value, quality C, listed apart
 * and never added to the units' mark-based totals.
 */
export interface CreateVaultMarketValuationStatementResponseShares {
  lines: Array<CreateVaultMarketValuationStatementResponseSharesLines>;
  impliedValueCents: number;
  note: string;
}

export function CreateVaultMarketValuationStatementResponseSharesFromJSON(json: any): CreateVaultMarketValuationStatementResponseShares {
  return CreateVaultMarketValuationStatementResponseSharesFromJSONTyped(json, false);
}

export function CreateVaultMarketValuationStatementResponseSharesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseShares {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lines': ((json['lines'] as Array<any>).map(CreateVaultMarketValuationStatementResponseSharesLinesFromJSON)),
    'impliedValueCents': json['impliedValueCents'],
    'note': json['note'],
  };
}

export function CreateVaultMarketValuationStatementResponseSharesToJSON(value?: CreateVaultMarketValuationStatementResponseShares | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lines': ((value.lines as Array<any>).map(CreateVaultMarketValuationStatementResponseSharesLinesToJSON)),
    'impliedValueCents': value.impliedValueCents,
    'note': value.note,
  };
}

