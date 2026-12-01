import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldFollowsItem {
  userId: string;
  displayName?: string | null;
  /**
   * True when they follow back. This is what "friend" means here.
   */
  mutual: boolean;
  followedAt: Date;
}

export function ListWorldFollowsItemFromJSON(json: any): ListWorldFollowsItem {
  return ListWorldFollowsItemFromJSONTyped(json, false);
}

export function ListWorldFollowsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldFollowsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'mutual': json['mutual'],
    'followedAt': (new Date(json['followedAt'])),
  };
}

export function ListWorldFollowsItemToJSON(value?: ListWorldFollowsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'displayName': value.displayName,
    'mutual': value.mutual,
    'followedAt': (value.followedAt.toISOString()),
  };
}

