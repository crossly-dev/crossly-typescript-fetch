import { exists, mapValues } from '../../runtime.ts';
export interface UpdateTeamSecurityRequest {
  /**
   * Require two-step sign-in (an authenticator app or a passkey) of every teammate.
   */
  requireTwoFactor: boolean;
}

export function UpdateTeamSecurityRequestFromJSON(json: any): UpdateTeamSecurityRequest {
  return UpdateTeamSecurityRequestFromJSONTyped(json, false);
}

export function UpdateTeamSecurityRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamSecurityRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requireTwoFactor': json['requireTwoFactor'],
  };
}

export function UpdateTeamSecurityRequestToJSON(value?: UpdateTeamSecurityRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requireTwoFactor': value.requireTwoFactor,
  };
}

