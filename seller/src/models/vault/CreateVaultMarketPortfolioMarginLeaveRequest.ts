import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPortfolioMarginLeaveRequest {
  subaccountId: string;
}

export function CreateVaultMarketPortfolioMarginLeaveRequestFromJSON(json: any): CreateVaultMarketPortfolioMarginLeaveRequest {
  return CreateVaultMarketPortfolioMarginLeaveRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketPortfolioMarginLeaveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginLeaveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subaccountId': json['subaccountId'],
  };
}

export function CreateVaultMarketPortfolioMarginLeaveRequestToJSON(value?: CreateVaultMarketPortfolioMarginLeaveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subaccountId': value.subaccountId,
  };
}

