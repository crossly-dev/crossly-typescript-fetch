import { exists, mapValues } from '../../runtime.ts';
import {
  FundingPoolResponseDataPool,
  FundingPoolResponseDataPoolFromJSON,
  FundingPoolResponseDataPoolFromJSONTyped,
  FundingPoolResponseDataPoolToJSON,
} from '../common/FundingPoolResponseDataPool.ts';

export interface GetFundingPoolResponse {
  data: FundingPoolResponseDataPool;
}

export function GetFundingPoolResponseFromJSON(json: any): GetFundingPoolResponse {
  return GetFundingPoolResponseFromJSONTyped(json, false);
}

export function GetFundingPoolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingPoolResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': FundingPoolResponseDataPoolFromJSON(json['data']),
  };
}

export function GetFundingPoolResponseToJSON(value?: GetFundingPoolResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': FundingPoolResponseDataPoolToJSON(value.data),
  };
}

