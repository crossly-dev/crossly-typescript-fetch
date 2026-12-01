import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCash {
  usdCents: number;
  cbxValueCents: number;
  basis?: CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashBasisEnum;
  freeCents?: number | null;
  lockedCents?: number | null;
}

export enum CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashBasisEnum {
  CustodianSplit = 'custodian_split',
  AssumedFree = 'assumed_free'
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashFromJSON(json: any): CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCash {
  return CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashFromJSONTyped(json, false);
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCash {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'usdCents': json['usdCents'],
    'cbxValueCents': json['cbxValueCents'],
    'basis': !exists(json, 'basis') ? undefined : json['basis'],
    'freeCents': !exists(json, 'freeCents') ? undefined : json['freeCents'],
    'lockedCents': !exists(json, 'lockedCents') ? undefined : json['lockedCents'],
  };
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashToJSON(value?: CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCash | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'usdCents': value.usdCents,
    'cbxValueCents': value.cbxValueCents,
    'basis': value.basis,
    'freeCents': value.freeCents,
    'lockedCents': value.lockedCents,
  };
}

