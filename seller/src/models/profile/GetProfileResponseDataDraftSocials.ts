import { exists, mapValues } from '../../runtime.ts';
export interface GetProfileResponseDataDraftSocials {
  /**
   * Stable id inside the document (reorder, remove).
   */
  id: string;
  kind: GetProfileResponseDataDraftSocialsKindEnum;
  /**
   * The normalised handle ('kicksbyjo', '@chan', 'u/name', 'discord.gg/abc', 'example.com').
   */
  handle: string;
  /**
   * Where it links; null for a Discord username (copy only).
   */
  href?: string | null;
}

export enum GetProfileResponseDataDraftSocialsKindEnum {
  Facebook = 'facebook',
  Whatnot = 'whatnot',
  Website = 'website',
  X = 'x',
  Telegram = 'telegram',
  Instagram = 'instagram',
  Tiktok = 'tiktok',
  Youtube = 'youtube',
  DiscordUser = 'discord_user',
  DiscordServer = 'discord_server',
  Twitch = 'twitch',
  EbayStore = 'ebay_store',
  Threads = 'threads',
  Bluesky = 'bluesky',
  Reddit = 'reddit',
  Linktree = 'linktree'
}

export function GetProfileResponseDataDraftSocialsFromJSON(json: any): GetProfileResponseDataDraftSocials {
  return GetProfileResponseDataDraftSocialsFromJSONTyped(json, false);
}

export function GetProfileResponseDataDraftSocialsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseDataDraftSocials {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'handle': json['handle'],
    'href': !exists(json, 'href') ? undefined : json['href'],
  };
}

export function GetProfileResponseDataDraftSocialsToJSON(value?: GetProfileResponseDataDraftSocials | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'handle': value.handle,
    'href': value.href,
  };
}

