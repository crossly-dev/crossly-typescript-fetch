import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionExhibitResponseConvention {
  id: string;
  title: string;
  description?: string | null;
  status: string;
  startsAt: string;
  endsAt: string;
  opensHour: number;
  closesHour: number;
  timezone: string;
  theme: string;
  bookingMode: string;
  revenueShareBps: number;
  categories: Array<string>;
  /**
   * True for a convention made on the full page (tiers); false for a legacy one (one table each).
   */
  tiered: boolean;
  isHost: boolean;
}

export function GetWorldConventionExhibitResponseConventionFromJSON(json: any): GetWorldConventionExhibitResponseConvention {
  return GetWorldConventionExhibitResponseConventionFromJSONTyped(json, false);
}

export function GetWorldConventionExhibitResponseConventionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionExhibitResponseConvention {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'status': json['status'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'opensHour': json['opensHour'],
    'closesHour': json['closesHour'],
    'timezone': json['timezone'],
    'theme': json['theme'],
    'bookingMode': json['bookingMode'],
    'revenueShareBps': json['revenueShareBps'],
    'categories': json['categories'],
    'tiered': json['tiered'],
    'isHost': json['isHost'],
  };
}

export function GetWorldConventionExhibitResponseConventionToJSON(value?: GetWorldConventionExhibitResponseConvention | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'description': value.description,
    'status': value.status,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'opensHour': value.opensHour,
    'closesHour': value.closesHour,
    'timezone': value.timezone,
    'theme': value.theme,
    'bookingMode': value.bookingMode,
    'revenueShareBps': value.revenueShareBps,
    'categories': value.categories,
    'tiered': value.tiered,
    'isHost': value.isHost,
  };
}

