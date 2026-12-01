import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingApplyResponseDataUseBreakdown {
  use: string;
  cents: number;
}

export function CreateFundingApplyResponseDataUseBreakdownFromJSON(json: any): CreateFundingApplyResponseDataUseBreakdown {
  return CreateFundingApplyResponseDataUseBreakdownFromJSONTyped(json, false);
}

export function CreateFundingApplyResponseDataUseBreakdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingApplyResponseDataUseBreakdown {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'use': json['use'],
    'cents': json['cents'],
  };
}

export function CreateFundingApplyResponseDataUseBreakdownToJSON(value?: CreateFundingApplyResponseDataUseBreakdown | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'use': value.use,
    'cents': value.cents,
  };
}

