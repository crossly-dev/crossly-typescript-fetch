import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateVaultMarketPartnerMeResponseProfile,
  UpdateVaultMarketPartnerMeResponseProfileFromJSON,
  UpdateVaultMarketPartnerMeResponseProfileFromJSONTyped,
  UpdateVaultMarketPartnerMeResponseProfileToJSON,
} from './UpdateVaultMarketPartnerMeResponseProfile.ts';

export interface UpdateVaultMarketPartnerMeResponse {
  profile: UpdateVaultMarketPartnerMeResponseProfile;
}

export function UpdateVaultMarketPartnerMeResponseFromJSON(json: any): UpdateVaultMarketPartnerMeResponse {
  return UpdateVaultMarketPartnerMeResponseFromJSONTyped(json, false);
}

export function UpdateVaultMarketPartnerMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketPartnerMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'profile': UpdateVaultMarketPartnerMeResponseProfileFromJSON(json['profile']),
  };
}

export function UpdateVaultMarketPartnerMeResponseToJSON(value?: UpdateVaultMarketPartnerMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'profile': UpdateVaultMarketPartnerMeResponseProfileToJSON(value.profile),
  };
}

