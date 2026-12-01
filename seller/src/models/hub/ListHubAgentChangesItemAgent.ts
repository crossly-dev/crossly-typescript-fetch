import { exists, mapValues } from '../../runtime.ts';
export interface ListHubAgentChangesItemAgent {
  /**
   * The token's public prefix ("crossly_pat_a3b1…"), or the OAuth app id for an app token.
   */
  label: string;
  patId?: string | null;
  oauthAppId?: string | null;
  /**
   * A teammate's token acting in the owner's account: the teammate.
   */
  actorUserId?: string | null;
}

export function ListHubAgentChangesItemAgentFromJSON(json: any): ListHubAgentChangesItemAgent {
  return ListHubAgentChangesItemAgentFromJSONTyped(json, false);
}

export function ListHubAgentChangesItemAgentFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListHubAgentChangesItemAgent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'patId': !exists(json, 'patId') ? undefined : json['patId'],
    'oauthAppId': !exists(json, 'oauthAppId') ? undefined : json['oauthAppId'],
    'actorUserId': !exists(json, 'actorUserId') ? undefined : json['actorUserId'],
  };
}

export function ListHubAgentChangesItemAgentToJSON(value?: ListHubAgentChangesItemAgent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'patId': value.patId,
    'oauthAppId': value.oauthAppId,
    'actorUserId': value.actorUserId,
  };
}

