import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSponsoredAdBoostRemoveResponseData,
  CreateSponsoredAdBoostRemoveResponseDataFromJSON,
  CreateSponsoredAdBoostRemoveResponseDataFromJSONTyped,
  CreateSponsoredAdBoostRemoveResponseDataToJSON,
} from './CreateSponsoredAdBoostRemoveResponseData.ts';

export interface CreateSponsoredAdBoostRemoveResponse {
  data: CreateSponsoredAdBoostRemoveResponseData;
}

export function CreateSponsoredAdBoostRemoveResponseFromJSON(json: any): CreateSponsoredAdBoostRemoveResponse {
  return CreateSponsoredAdBoostRemoveResponseFromJSONTyped(json, false);
}

export function CreateSponsoredAdBoostRemoveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdBoostRemoveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSponsoredAdBoostRemoveResponseDataFromJSON(json['data']),
  };
}

export function CreateSponsoredAdBoostRemoveResponseToJSON(value?: CreateSponsoredAdBoostRemoveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSponsoredAdBoostRemoveResponseDataToJSON(value.data),
  };
}

