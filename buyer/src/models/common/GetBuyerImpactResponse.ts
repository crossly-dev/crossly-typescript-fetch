import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerImpactResponseData,
  GetBuyerImpactResponseDataFromJSON,
  GetBuyerImpactResponseDataFromJSONTyped,
  GetBuyerImpactResponseDataToJSON,
} from './GetBuyerImpactResponseData.ts';

export interface GetBuyerImpactResponse {
  data?: GetBuyerImpactResponseData | null;
}

export function GetBuyerImpactResponseFromJSON(json: any): GetBuyerImpactResponse {
  return GetBuyerImpactResponseFromJSONTyped(json, false);
}

export function GetBuyerImpactResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerImpactResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetBuyerImpactResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerImpactResponseToJSON(value?: GetBuyerImpactResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerImpactResponseDataToJSON(value.data),
  };
}

