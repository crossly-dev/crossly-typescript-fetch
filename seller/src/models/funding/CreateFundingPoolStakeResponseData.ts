import { exists, mapValues } from '../../runtime.ts';
import {
  FundingPoolResponseData,
  FundingPoolResponseDataFromJSON,
  FundingPoolResponseDataFromJSONTyped,
  FundingPoolResponseDataToJSON,
} from '../common/FundingPoolResponseData.ts';

export interface CreateFundingPoolStakeResponseData {
  duplicate: boolean;
  view: FundingPoolResponseData;
}

export function CreateFundingPoolStakeResponseDataFromJSON(json: any): CreateFundingPoolStakeResponseData {
  return CreateFundingPoolStakeResponseDataFromJSONTyped(json, false);
}

export function CreateFundingPoolStakeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPoolStakeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'duplicate': json['duplicate'],
    'view': FundingPoolResponseDataFromJSON(json['view']),
  };
}

export function CreateFundingPoolStakeResponseDataToJSON(value?: CreateFundingPoolStakeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'duplicate': value.duplicate,
    'view': FundingPoolResponseDataToJSON(value.view),
  };
}

