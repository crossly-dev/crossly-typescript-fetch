import { exists, mapValues } from '../../runtime.ts';
import {
  SponsoredAdResponseData,
  SponsoredAdResponseDataFromJSON,
  SponsoredAdResponseDataFromJSONTyped,
  SponsoredAdResponseDataToJSON,
} from './SponsoredAdResponseData.ts';

export interface SponsoredAdResponse {
  data: SponsoredAdResponseData;
}

export function SponsoredAdResponseFromJSON(json: any): SponsoredAdResponse {
  return SponsoredAdResponseFromJSONTyped(json, false);
}

export function SponsoredAdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': SponsoredAdResponseDataFromJSON(json['data']),
  };
}

export function SponsoredAdResponseToJSON(value?: SponsoredAdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': SponsoredAdResponseDataToJSON(value.data),
  };
}

