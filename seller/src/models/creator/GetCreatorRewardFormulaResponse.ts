import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorRewardFormulaResponseData,
  GetCreatorRewardFormulaResponseDataFromJSON,
  GetCreatorRewardFormulaResponseDataFromJSONTyped,
  GetCreatorRewardFormulaResponseDataToJSON,
} from './GetCreatorRewardFormulaResponseData.ts';

export interface GetCreatorRewardFormulaResponse {
  data: GetCreatorRewardFormulaResponseData;
}

export function GetCreatorRewardFormulaResponseFromJSON(json: any): GetCreatorRewardFormulaResponse {
  return GetCreatorRewardFormulaResponseFromJSONTyped(json, false);
}

export function GetCreatorRewardFormulaResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorRewardFormulaResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCreatorRewardFormulaResponseDataFromJSON(json['data']),
  };
}

export function GetCreatorRewardFormulaResponseToJSON(value?: GetCreatorRewardFormulaResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCreatorRewardFormulaResponseDataToJSON(value.data),
  };
}

