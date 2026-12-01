import { exists, mapValues } from '../../runtime.ts';
export interface GetCustomerResponseProfiles {
  platform: string;
  handle: string;
  platformUserId?: string | null;
  displayName?: string | null;
  /**
   * Always a Crossly CDN url — buyer avatars are rehosted, never hotlinked.
   */
  avatarUrl?: string | null;
  profileUrl?: string | null;
  /**
   * Star rating normalised to 0–5, only where the marketplace has stars.
   */
  rating?: number | null;
  ratingCount?: number | null;
  /**
   * eBay-style net feedback score.
   */
  feedbackScore?: number | null;
  /**
   * 0–100.
   */
  positivePercent?: number | null;
  /**
   * ISO timestamp.
   */
  memberSince?: string | null;
  location?: string | null;
  followersCount?: number | null;
  followingCount?: number | null;
  listingsCount?: number | null;
  soldCount?: number | null;
  purchasesCount?: number | null;
  verified?: boolean | null;
  badges: Array<string>;
  source: GetCustomerResponseProfilesSourceEnum;
  /**
   * ISO timestamp of the last enrichment attempt.
   */
  fetchedAt?: string | null;
  fetchStatus: GetCustomerResponseProfilesFetchStatusEnum;
}

export enum GetCustomerResponseProfilesSourceEnum {
  Crossly = 'crossly',
  Order = 'order',
  ProfileFetch = 'profile_fetch'
}/**
*/
export enum GetCustomerResponseProfilesFetchStatusEnum {
  Ok = 'ok',
  Error = 'error',
  Unsupported = 'unsupported',
  NotFound = 'not_found'
}

export function GetCustomerResponseProfilesFromJSON(json: any): GetCustomerResponseProfiles {
  return GetCustomerResponseProfilesFromJSONTyped(json, false);
}

export function GetCustomerResponseProfilesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResponseProfiles {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'handle': json['handle'],
    'platformUserId': !exists(json, 'platformUserId') ? undefined : json['platformUserId'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'profileUrl': !exists(json, 'profileUrl') ? undefined : json['profileUrl'],
    'rating': !exists(json, 'rating') ? undefined : json['rating'],
    'ratingCount': !exists(json, 'ratingCount') ? undefined : json['ratingCount'],
    'feedbackScore': !exists(json, 'feedbackScore') ? undefined : json['feedbackScore'],
    'positivePercent': !exists(json, 'positivePercent') ? undefined : json['positivePercent'],
    'memberSince': !exists(json, 'memberSince') ? undefined : json['memberSince'],
    'location': !exists(json, 'location') ? undefined : json['location'],
    'followersCount': !exists(json, 'followersCount') ? undefined : json['followersCount'],
    'followingCount': !exists(json, 'followingCount') ? undefined : json['followingCount'],
    'listingsCount': !exists(json, 'listingsCount') ? undefined : json['listingsCount'],
    'soldCount': !exists(json, 'soldCount') ? undefined : json['soldCount'],
    'purchasesCount': !exists(json, 'purchasesCount') ? undefined : json['purchasesCount'],
    'verified': !exists(json, 'verified') ? undefined : json['verified'],
    'badges': json['badges'],
    'source': json['source'],
    'fetchedAt': !exists(json, 'fetchedAt') ? undefined : json['fetchedAt'],
    'fetchStatus': json['fetchStatus'],
  };
}

export function GetCustomerResponseProfilesToJSON(value?: GetCustomerResponseProfiles | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'handle': value.handle,
    'platformUserId': value.platformUserId,
    'displayName': value.displayName,
    'avatarUrl': value.avatarUrl,
    'profileUrl': value.profileUrl,
    'rating': value.rating,
    'ratingCount': value.ratingCount,
    'feedbackScore': value.feedbackScore,
    'positivePercent': value.positivePercent,
    'memberSince': value.memberSince,
    'location': value.location,
    'followersCount': value.followersCount,
    'followingCount': value.followingCount,
    'listingsCount': value.listingsCount,
    'soldCount': value.soldCount,
    'purchasesCount': value.purchasesCount,
    'verified': value.verified,
    'badges': value.badges,
    'source': value.source,
    'fetchedAt': value.fetchedAt,
    'fetchStatus': value.fetchStatus,
  };
}

