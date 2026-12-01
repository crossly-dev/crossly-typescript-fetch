import { exists, mapValues } from '../../runtime.ts';
/**
 * false on a channel = the routed teammates never get this group on it.
 */
export interface UpdateTeamAlertRoutingRequestChannels {
  email?: boolean;
  push?: boolean;
  inApp?: boolean;
}

export function UpdateTeamAlertRoutingRequestChannelsFromJSON(json: any): UpdateTeamAlertRoutingRequestChannels {
  return UpdateTeamAlertRoutingRequestChannelsFromJSONTyped(json, false);
}

export function UpdateTeamAlertRoutingRequestChannelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamAlertRoutingRequestChannels {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'email': !exists(json, 'email') ? undefined : json['email'],
    'push': !exists(json, 'push') ? undefined : json['push'],
    'inApp': !exists(json, 'inApp') ? undefined : json['inApp'],
  };
}

export function UpdateTeamAlertRoutingRequestChannelsToJSON(value?: UpdateTeamAlertRoutingRequestChannels | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'email': value.email,
    'push': value.push,
    'inApp': value.inApp,
  };
}

