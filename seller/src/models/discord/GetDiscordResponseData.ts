import { exists, mapValues } from '../../runtime.ts';
import {
  GetDiscordResponseDataAlerts,
  GetDiscordResponseDataAlertsFromJSON,
  GetDiscordResponseDataAlertsFromJSONTyped,
  GetDiscordResponseDataAlertsToJSON,
} from './GetDiscordResponseDataAlerts.ts';
import {
  GetDiscordResponseDataFeeds,
  GetDiscordResponseDataFeedsFromJSON,
  GetDiscordResponseDataFeedsFromJSONTyped,
  GetDiscordResponseDataFeedsToJSON,
} from './GetDiscordResponseDataFeeds.ts';

export interface GetDiscordResponseData {
  /**
   * The deployment has the Discord app configured.
   */
  available: boolean;
  linked: boolean;
  discordUserId?: string | null;
  username?: string | null;
  /**
   * Discord refused a DM (they block DMs from apps); alerts resume after their next command.
   */
  dmBlocked: boolean;
  userInstalled: boolean;
  linkedAt?: string | null;
  /**
   * The deployment has a community server set up: the connect pages show "Join the Crossly community server".
   */
  communityAvailable: boolean;
  /**
   * Linked with the community-join box ticked and Discord added them (they may have left since).
   */
  communityJoined: boolean;
  /**
   * Linked Roles are live for this link (Discord shows the Crossly connection on their profile).
   */
  roleConnection: boolean;
  /**
   * Add the app to your Discord account (user install).
   */
  installUrl?: string | null;
  /**
   * Add the app to a server (for a channel feed).
   */
  serverInstallUrl?: string | null;
  alerts: GetDiscordResponseDataAlerts;
  feeds: Array<GetDiscordResponseDataFeeds>;
}

export function GetDiscordResponseDataFromJSON(json: any): GetDiscordResponseData {
  return GetDiscordResponseDataFromJSONTyped(json, false);
}

export function GetDiscordResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscordResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'linked': json['linked'],
    'discordUserId': !exists(json, 'discordUserId') ? undefined : json['discordUserId'],
    'username': !exists(json, 'username') ? undefined : json['username'],
    'dmBlocked': json['dmBlocked'],
    'userInstalled': json['userInstalled'],
    'linkedAt': !exists(json, 'linkedAt') ? undefined : json['linkedAt'],
    'communityAvailable': json['communityAvailable'],
    'communityJoined': json['communityJoined'],
    'roleConnection': json['roleConnection'],
    'installUrl': !exists(json, 'installUrl') ? undefined : json['installUrl'],
    'serverInstallUrl': !exists(json, 'serverInstallUrl') ? undefined : json['serverInstallUrl'],
    'alerts': GetDiscordResponseDataAlertsFromJSON(json['alerts']),
    'feeds': ((json['feeds'] as Array<any>).map(GetDiscordResponseDataFeedsFromJSON)),
  };
}

export function GetDiscordResponseDataToJSON(value?: GetDiscordResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'linked': value.linked,
    'discordUserId': value.discordUserId,
    'username': value.username,
    'dmBlocked': value.dmBlocked,
    'userInstalled': value.userInstalled,
    'linkedAt': value.linkedAt,
    'communityAvailable': value.communityAvailable,
    'communityJoined': value.communityJoined,
    'roleConnection': value.roleConnection,
    'installUrl': value.installUrl,
    'serverInstallUrl': value.serverInstallUrl,
    'alerts': GetDiscordResponseDataAlertsToJSON(value.alerts),
    'feeds': ((value.feeds as Array<any>).map(GetDiscordResponseDataFeedsToJSON)),
  };
}

