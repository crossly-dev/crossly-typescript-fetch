import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgCreatorGamePopularityResponseData,
  GetTcgCreatorGamePopularityResponseDataFromJSON,
  GetTcgCreatorGamePopularityResponseDataFromJSONTyped,
  GetTcgCreatorGamePopularityResponseDataToJSON,
} from './GetTcgCreatorGamePopularityResponseData.ts';

export interface GetTcgCreatorGamePopularityResponse {
  data?: GetTcgCreatorGamePopularityResponseData | null;
}

export function GetTcgCreatorGamePopularityResponseFromJSON(json: any): GetTcgCreatorGamePopularityResponse {
  return GetTcgCreatorGamePopularityResponseFromJSONTyped(json, false);
}

export function GetTcgCreatorGamePopularityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGamePopularityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetTcgCreatorGamePopularityResponseDataFromJSON(json['data']),
  };
}

export function GetTcgCreatorGamePopularityResponseToJSON(value?: GetTcgCreatorGamePopularityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTcgCreatorGamePopularityResponseDataToJSON(value.data),
  };
}

