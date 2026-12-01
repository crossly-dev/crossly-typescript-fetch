import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldHuntResponseDataSeason {
  id: string;
  name: string;
  startsAt: string;
  endsAt: string;
  title: string;
  titleTop: number;
  /**
   * False once it has ended (its Scoreboard still shows).
   */
  live: boolean;
}

export function GetWorldHuntResponseDataSeasonFromJSON(json: any): GetWorldHuntResponseDataSeason {
  return GetWorldHuntResponseDataSeasonFromJSONTyped(json, false);
}

export function GetWorldHuntResponseDataSeasonFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHuntResponseDataSeason {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'title': json['title'],
    'titleTop': json['titleTop'],
    'live': json['live'],
  };
}

export function GetWorldHuntResponseDataSeasonToJSON(value?: GetWorldHuntResponseDataSeason | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'title': value.title,
    'titleTop': value.titleTop,
    'live': value.live,
  };
}

