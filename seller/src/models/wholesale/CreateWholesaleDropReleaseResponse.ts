import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleDropReleaseResponseData,
  CreateWholesaleDropReleaseResponseDataFromJSON,
  CreateWholesaleDropReleaseResponseDataFromJSONTyped,
  CreateWholesaleDropReleaseResponseDataToJSON,
} from './CreateWholesaleDropReleaseResponseData.ts';

export interface CreateWholesaleDropReleaseResponse {
  data: CreateWholesaleDropReleaseResponseData;
}

export function CreateWholesaleDropReleaseResponseFromJSON(json: any): CreateWholesaleDropReleaseResponse {
  return CreateWholesaleDropReleaseResponseFromJSONTyped(json, false);
}

export function CreateWholesaleDropReleaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleDropReleaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleDropReleaseResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleDropReleaseResponseToJSON(value?: CreateWholesaleDropReleaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleDropReleaseResponseDataToJSON(value.data),
  };
}

