import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleOverviewResponseDataProfile,
  GetWholesaleOverviewResponseDataProfileFromJSON,
  GetWholesaleOverviewResponseDataProfileFromJSONTyped,
  GetWholesaleOverviewResponseDataProfileToJSON,
} from './GetWholesaleOverviewResponseDataProfile.ts';

export interface UpdateWholesaleProfileResponse {
  data: GetWholesaleOverviewResponseDataProfile;
}

export function UpdateWholesaleProfileResponseFromJSON(json: any): UpdateWholesaleProfileResponse {
  return UpdateWholesaleProfileResponseFromJSONTyped(json, false);
}

export function UpdateWholesaleProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWholesaleOverviewResponseDataProfileFromJSON(json['data']),
  };
}

export function UpdateWholesaleProfileResponseToJSON(value?: UpdateWholesaleProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWholesaleOverviewResponseDataProfileToJSON(value.data),
  };
}

