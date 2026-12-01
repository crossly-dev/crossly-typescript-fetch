import { exists, mapValues } from '../../runtime.ts';
import {
  FundingPoolResponseData,
  FundingPoolResponseDataFromJSON,
  FundingPoolResponseDataFromJSONTyped,
  FundingPoolResponseDataToJSON,
} from './FundingPoolResponseData.ts';

export interface FundingPoolResponse {
  data: FundingPoolResponseData;
}

export function FundingPoolResponseFromJSON(json: any): FundingPoolResponse {
  return FundingPoolResponseFromJSONTyped(json, false);
}

export function FundingPoolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): FundingPoolResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': FundingPoolResponseDataFromJSON(json['data']),
  };
}

export function FundingPoolResponseToJSON(value?: FundingPoolResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': FundingPoolResponseDataToJSON(value.data),
  };
}

