import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPortfolioResponseHoldings {
  bookKey?: string | null;
  markCents?: number | null;
  markQuality: GetVaultMarketPortfolioResponseHoldingsMarkQualityEnum;
  markConfidenceBps?: number | null;
  pnlCents?: number | null;
  onLien: boolean;
  situation: string;
  tradable: boolean;
  id: string;
  status: string;
  variantId?: string | null;
  condition: string;
  gradeKey?: string | null;
  lendEnabled: boolean;
  minAprBps?: number | null;
  lien?: string | null;
  loanId?: string | null;
  storageCents: number;
  declaredValueCents?: number | null;
  insuredValueCents?: number | null;
  skuId: string;
  skuName?: string | null;
  imageUrl?: string | null;
  variantLabel?: string | null;
  costCents?: number | null;
}

export enum GetVaultMarketPortfolioResponseHoldingsMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketPortfolioResponseHoldingsFromJSON(json: any): GetVaultMarketPortfolioResponseHoldings {
  return GetVaultMarketPortfolioResponseHoldingsFromJSONTyped(json, false);
}

export function GetVaultMarketPortfolioResponseHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPortfolioResponseHoldings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markQuality': json['markQuality'],
    'markConfidenceBps': !exists(json, 'markConfidenceBps') ? undefined : json['markConfidenceBps'],
    'pnlCents': !exists(json, 'pnlCents') ? undefined : json['pnlCents'],
    'onLien': json['onLien'],
    'situation': json['situation'],
    'tradable': json['tradable'],
    'id': json['id'],
    'status': json['status'],
    'variantId': !exists(json, 'variantId') ? undefined : json['variantId'],
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'lendEnabled': json['lendEnabled'],
    'minAprBps': !exists(json, 'minAprBps') ? undefined : json['minAprBps'],
    'lien': !exists(json, 'lien') ? undefined : json['lien'],
    'loanId': !exists(json, 'loanId') ? undefined : json['loanId'],
    'storageCents': json['storageCents'],
    'declaredValueCents': !exists(json, 'declaredValueCents') ? undefined : json['declaredValueCents'],
    'insuredValueCents': !exists(json, 'insuredValueCents') ? undefined : json['insuredValueCents'],
    'skuId': json['skuId'],
    'skuName': !exists(json, 'skuName') ? undefined : json['skuName'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'variantLabel': !exists(json, 'variantLabel') ? undefined : json['variantLabel'],
    'costCents': !exists(json, 'costCents') ? undefined : json['costCents'],
  };
}

export function GetVaultMarketPortfolioResponseHoldingsToJSON(value?: GetVaultMarketPortfolioResponseHoldings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'markCents': value.markCents,
    'markQuality': value.markQuality,
    'markConfidenceBps': value.markConfidenceBps,
    'pnlCents': value.pnlCents,
    'onLien': value.onLien,
    'situation': value.situation,
    'tradable': value.tradable,
    'id': value.id,
    'status': value.status,
    'variantId': value.variantId,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'lendEnabled': value.lendEnabled,
    'minAprBps': value.minAprBps,
    'lien': value.lien,
    'loanId': value.loanId,
    'storageCents': value.storageCents,
    'declaredValueCents': value.declaredValueCents,
    'insuredValueCents': value.insuredValueCents,
    'skuId': value.skuId,
    'skuName': value.skuName,
    'imageUrl': value.imageUrl,
    'variantLabel': value.variantLabel,
    'costCents': value.costCents,
  };
}

