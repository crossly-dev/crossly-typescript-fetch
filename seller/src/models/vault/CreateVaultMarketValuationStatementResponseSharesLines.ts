import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketValuationStatementResponseSharesLines {
  seriesId: string;
  code: string;
  title?: string | null;
  shares: number;
  totalShares: number;
  pctText: string;
  priceCents: number;
  impliedValueCents: number;
}

export function CreateVaultMarketValuationStatementResponseSharesLinesFromJSON(json: any): CreateVaultMarketValuationStatementResponseSharesLines {
  return CreateVaultMarketValuationStatementResponseSharesLinesFromJSONTyped(json, false);
}

export function CreateVaultMarketValuationStatementResponseSharesLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseSharesLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seriesId': json['seriesId'],
    'code': json['code'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'shares': json['shares'],
    'totalShares': json['totalShares'],
    'pctText': json['pctText'],
    'priceCents': json['priceCents'],
    'impliedValueCents': json['impliedValueCents'],
  };
}

export function CreateVaultMarketValuationStatementResponseSharesLinesToJSON(value?: CreateVaultMarketValuationStatementResponseSharesLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seriesId': value.seriesId,
    'code': value.code,
    'title': value.title,
    'shares': value.shares,
    'totalShares': value.totalShares,
    'pctText': value.pctText,
    'priceCents': value.priceCents,
    'impliedValueCents': value.impliedValueCents,
  };
}

