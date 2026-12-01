import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldManageOverviewResponseDataConventionsNext,
  GetWorldManageOverviewResponseDataConventionsNextFromJSON,
  GetWorldManageOverviewResponseDataConventionsNextFromJSONTyped,
  GetWorldManageOverviewResponseDataConventionsNextToJSON,
} from './GetWorldManageOverviewResponseDataConventionsNext.ts';

export interface GetWorldManageOverviewResponseDataConventions {
  hosting: number;
  exhibiting: number;
  invitations: number;
  next?: GetWorldManageOverviewResponseDataConventionsNext | null;
}

export function GetWorldManageOverviewResponseDataConventionsFromJSON(json: any): GetWorldManageOverviewResponseDataConventions {
  return GetWorldManageOverviewResponseDataConventionsFromJSONTyped(json, false);
}

export function GetWorldManageOverviewResponseDataConventionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseDataConventions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'hosting': json['hosting'],
    'exhibiting': json['exhibiting'],
    'invitations': json['invitations'],
    'next': !exists(json, 'next') ? undefined : GetWorldManageOverviewResponseDataConventionsNextFromJSON(json['next']),
  };
}

export function GetWorldManageOverviewResponseDataConventionsToJSON(value?: GetWorldManageOverviewResponseDataConventions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'hosting': value.hosting,
    'exhibiting': value.exhibiting,
    'invitations': value.invitations,
    'next': GetWorldManageOverviewResponseDataConventionsNextToJSON(value.next),
  };
}

